<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

Route::get('/', fn () => redirect('/login'));

Route::get('/test-log', function () {
    Log::info('Test backend log entry from web route.');

    return 'Log entry added!';
});

// Rota para alterar o idioma
Route::post('/locale', [\App\Http\Controllers\LocaleController::class, 'setLocale'])->name('locale.set');

$loginPageHandler = function ($slugOrDomain = null) {
    if (session()->has('token')) {
        // Se o usuário já está logado e acessou uma URL de tenant, verificamos se devemos trocar o contexto
        if ($slugOrDomain) {
            $business = \App\Models\Business::where(function ($q) use ($slugOrDomain) {
                $q->where('slug', $slugOrDomain)->orWhere('domain', $slugOrDomain);
            })->first();

            if ($business) {
                $userEmail = session('user.email');
                $user = \App\Models\User::where('email', $userEmail)->first();

                // Verifica se o usuário pertence a este business
                if ($user && $user->memberships()->where('business_id', $business->business_id)->exists()) {
                    // Atualiza o business_id na sessão do usuário
                    $sessionUser = session('user');
                    $sessionUser['business_id'] = $business->business_id;
                    session(['user' => $sessionUser]);
                }
            }
        }

        return redirect()->route('dashboard');
    }

    // Carregar configurações da marca
    $branding = null;
    $business = null;
    $host = request()->getHost();

    // 0. Prioridade: Parâmetro da Rota (Slug ou Domínio)
    if ($slugOrDomain) {
        $business = \App\Models\Business::where(function ($q) use ($slugOrDomain) {
            $q->where('slug', $slugOrDomain)->orWhere('domain', $slugOrDomain);
        })->first();
    }

    // 1. Tentar por Header ou Query Param
    if (! $business) {
        if (request()->header('X-Tenant-Slug')) {
            $business = \App\Models\Business::where('slug', request()->header('X-Tenant-Slug'))->first();
        } elseif (request()->header('X-Tenant-Domain')) {
            $business = \App\Models\Business::where('domain', request()->header('X-Tenant-Domain'))->first();
        } elseif (request()->has('slug')) {
            $business = \App\Models\Business::where('slug', request('slug'))->first();
        } elseif (request()->has('domain')) {
            $business = \App\Models\Business::where('domain', request('domain'))->first();
        }
    }

    // 2. Tentar identificar o business pelo domínio (Host)
    if (! $business) {
        $business = \App\Models\Business::where('domain', $host)->first();
    }

    // 3. Se não encontrou, tentar pelo slug (subdomínio)
    // Ex: empresa.sistema.com -> slug = empresa
    if (! $business) {
        $parts = explode('.', $host);
        // Verifica se tem subdomínio (ignorando www)
        if (count($parts) > 1) {
            $subdomain = $parts[0];
            if ($subdomain !== 'www') {
                $business = \App\Models\Business::where('slug', $subdomain)->first();
            }
        }
    }

    // 4. Se houver sessão ativa e ainda não temos business
    if (! $business && session()->has('user') && session('user.business_id')) {
        $business = \App\Models\Business::find(session('user.business_id'));
    }

    // 5. REMOVIDO: Não devemos carregar business aleatório/último se não houver identificação clara.
    // O sistema deve exibir a tela de login genérica.

    if ($business) {
        // Mesmo sem cores customizadas, enviamos a identidade do business para persistência
        $branding = [
            'name' => $business->name,
            'slug' => $business->slug,
            'logo' => $business->images['logo'] ?? null,
            'colors' => $business->colors ?? [], // Envia array vazio se null
        ];
        Log::info('Login: Branding carregado', ['business_id' => $business->business_id, 'domain' => $host, 'param' => $slugOrDomain]);
    } else {
        Log::info('Login: Nenhum business encontrado ou sem cores', ['host' => $host]);
    }

    // Passar a configuração bruta do bgLogin para o frontend processar com generateBackgroundCSS
    if ($branding && isset($branding['colors']['bgLogin'])) {
        $branding['backgroundStyle'] = $branding['colors']['bgLogin'];
    }

    return Inertia::render('Auth/LoginPage', [
        'branding' => $branding,
    ]);
};

Route::get('/login', $loginPageHandler)->name('login');

Route::get('/convite/{token}', function (string $token) {
    $invitation = \App\Models\UserInvitation::query()
        ->where('token', \App\Models\UserInvitation::hashToken($token))
        ->first();

    $valid = $invitation !== null && $invitation->isPending();

    return Inertia::render('Auth/AcceptInvitePage', [
        'token' => $token,
        'email' => $valid ? $invitation->email : null,
        'businessName' => $valid ? ($invitation->business?->name ?? null) : null,
        'valid' => $valid,
    ]);
})->name('invitations.accept');

Route::get('/{slugOrDomain}/login', $loginPageHandler)->name('login.tenant');

Route::post('/login', function () {
    Log::info('Login attempt (Web)', ['username' => request('username'), 'slug' => request('slug')]);

    $data = request()->validate([
        'email' => 'required|email',
        'password' => 'required',
        'slug' => 'nullable|string',
    ]);

    // Otimização: Select específico para reduzir overhead
    $user = User::select('id', 'name', 'email', 'password')
        ->where('email', $data['email'])
        ->first();

    if (! $user) {
        Log::warning('Login failed: user not found', ['username' => $data['email']]);
    } elseif (! Hash::check($data['password'], (string) ($user->password))) {
        Log::warning('Login failed: invalid password', ['username' => $data['email']]);
    } else {
        Log::info('Login success', ['user_id' => $user->id]);
    }

    if (! $user || ! Hash::check($data['password'], (string) ($user->password))) {
        throw ValidationException::withMessages(['username' => __('auth.failed')]);
    }

    $token = base64_encode($user->email.'|'.now()->timestamp);
    $expiresAt = now()->addHours(8)->toIso8601String();

    $sessionData = [
        'user' => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email],
        'token' => $token,
        'expires_at' => $expiresAt,
    ];

    // Se o slug foi enviado, resolvemos o business e setamos na sessão
    if (! empty($data['slug'])) {
        $business = \App\Models\Business::where(function ($q) use ($data) {
            $q->where('slug', $data['slug'])->orWhere('domain', $data['slug']);
        })->first();

        if ($business && $user->memberships()->where('business_id', $business->business_id)->exists()) {
            $sessionData['user']['business_id'] = $business->business_id;
        }
    }

    session($sessionData);

    return redirect()->route('dashboard');
});

Route::get('/dashboard', fn () => Inertia::render('NewPages/Dashboard/DashboardPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('dashboard');
Route::get('/dashboard-v2', fn () => Inertia::render('NewPages/Dashboard/DashboardV2Page'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/metricas', fn () => Inertia::render('NewPages/Dashboard/MetricsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/financeiro', fn () => Inertia::render('NewPages/Dashboard/FinancialPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/relatorios', fn () => Inertia::render('NewPages/Dashboard/ReportsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/experiencia', fn () => Inertia::render('NewPages/Dashboard/ExperiencePage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/ias', fn () => Inertia::render('IasPage'));

Route::redirect('/settings', '/configuracoes')->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/configuracoes', fn () => Inertia::render('NewPages/Settings/SettingsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/configuracoes/procedimentos', [\App\Http\Controllers\ServiceCategoriesController::class, 'index'])->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/users', fn () => Inertia::render('NewPages/Users/UsersPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::redirect('/services', '/procedimentos')->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/procedimentos', fn () => Inertia::render('NewPages/Services/ServicesPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::redirect('/service-packages', '/pacotes-de-procedimentos')->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/pacotes-de-procedimentos', fn () => Inertia::render('NewPages/Services/ServicePackagesPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/sales', fn () => Inertia::render('Sales/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/sales/create', fn () => Inertia::render('Sales/Create'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/transactions', fn () => Inertia::render('Transactions/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/appointments', fn () => Inertia::render('Appointments/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/agendamentos', fn () => Inertia::render('NewPages/Appointments/AppointmentsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/appointments/create', fn () => Inertia::render('Appointments/Create'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/appointments/{id}/edit', fn ($id) => Inertia::render('Appointments/Edit', ['id' => $id]))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/configuracoes', fn () => Inertia::render('NewPages/Settings/SettingsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::redirect('/settings', '/configuracoes');

Route::get('/profile', fn () => Inertia::render('Profile/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/agenda', fn () => Inertia::render('NewPages/Schedule/SchedulePage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/comandas', fn () => Inertia::render('NewPages/Sales/SalesPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/pacientes', fn () => Inertia::render('NewPage/Patients/PatientsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients', fn () => Inertia::render('NewPage/Patients/PatientsPage'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients/create', fn () => Inertia::render('Patients/Create'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients/{id}/edit', fn ($id) => Inertia::render('Patients/Edit', ['id' => $id]))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/documentos', fn () => Inertia::render('Docs/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('docs.index');
Route::get('/componentes', fn () => Inertia::render('components/Componentes'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/theme-builder', fn () => Inertia::render('ThemeBuilder/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::post('/logout', function () {
    // Capturar o business_id antes de fazer flush
    $businessId = session('business_id');
    auth()->logout();
    session()->flush();
    if ($businessId) {
        session(['business_id' => $businessId]);
    }

    return redirect()->route('login');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('logout');

Route::post('/register/business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])->name('register.business');

// Aliases públicos para testes (sem prefixo /api)
Route::post('/v1/auth/register-business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])
    ->withoutMiddleware([\App\Http\Middleware\VerifyCsrfToken::class]);
Route::post('/v1/auth/register-user', [\App\Http\Controllers\Auth\UserRegistrationController::class, 'store'])
    ->withoutMiddleware([\App\Http\Middleware\VerifyCsrfToken::class]);

// Rota para seleção de tenant (redireciona para login se não autenticado)
Route::get('/select-tenant', function () {
    if (session()->has('token')) {
        // Se autenticado, tenta redirecionar para dashboard
        return redirect()->route('dashboard');
    }

    // Se não autenticado, redireciona para login
    return redirect()->route('login');
})->name('select-tenant');

// Debug de resolução de locale para testes
Route::get('/debug/locale', fn () => response()->json(['locale' => app()->getLocale()]));

// Health check web dedicado
Route::get('/healthz', function () {
    $dbOk = false;
    try {
        DB::connection()->getPdo();
        // opcional: SELECT 1 para garantir roundtrip
        DB::select('select 1');
        $dbOk = true;
    } catch (\Throwable $e) {
        $dbOk = false;
    }

    $ok = $dbOk;
    $status = $ok ? 200 : 503;

    return response()->json([
        'ok' => $ok,
        'checks' => ['database' => $dbOk],
    ], $status);
});
