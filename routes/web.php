<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

Route::get('/', fn () => redirect('/login'));

// Rota para alterar o idioma
Route::post('/locale', [\App\Http\Controllers\LocaleController::class, 'setLocale'])->name('locale.set');

Route::get('/login', function () {
    if (session()->has('token')) {
        return redirect()->route('dashboard');
    }

    // Carregar configurações da marca
    $branding = null;
    $business = null;
    $host = request()->getHost();

    // 0. Tentar por Query Param (para testes/dev)
    if (request()->has('slug')) {
        $business = \App\Models\Business::where('slug', request('slug'))->first();
    } elseif (request()->has('domain')) {
        $business = \App\Models\Business::where('domain', request('domain'))->first();
    }

    // 1. Tentar identificar o business pelo domínio
    if (!$business) {
        $business = \App\Models\Business::where('domain', $host)->first();
    }

    // 2. Se não encontrou, tentar pelo slug (subdomínio)
    // Ex: empresa.sistema.com -> slug = empresa
    if (!$business) {
        $parts = explode('.', $host);
        // Verifica se tem subdomínio (ignorando www)
        if (count($parts) > 1) {
            $subdomain = $parts[0];
            if ($subdomain !== 'www') {
                 $business = \App\Models\Business::where('slug', $subdomain)->first();
            }
        }
    }

    // 3. Se houver sessão ativa e ainda não temos business (ou para confirmar consistência), usa o da sessão?
    // Nota: Se o usuário acessa tenant1.com mas está logado no tenant2, o ideal é o domínio mandar (login do tenant1).
    // Mas se não achou business pelo domínio (acesso direto ou localhost), usa o da sessão.
    if (!$business && session()->has('user') && session('user.business_id')) {
        $business = \App\Models\Business::find(session('user.business_id'));
    }

    // 4. Fallback final: último business atualizado (mais provável de ser o que está sendo editado)
    if (!$business) {
        $business = \App\Models\Business::orderBy('updated_at', 'desc')->first();
    }

    if ($business && $business->colors) {
        $branding = [
            'logo' => $business->images['logo'] ?? null,
            'colors' => $business->colors,
        ];
        \Log::info('Login: Branding carregado', ['business_id' => $business->business_id, 'domain' => $host]);
    } else {
        \Log::info('Login: Nenhum business encontrado ou sem cores', ['host' => $host]);
    }

    // Passar a configuração bruta do bgLogin para o frontend processar com generateBackgroundCSS
    if ($branding && isset($branding['colors']['bgLogin'])) {
        $branding['backgroundStyle'] = $branding['colors']['bgLogin'];
    }

    return Inertia::render('Auth/LoginPage', [
        'branding' => $branding
    ]);
})->name('login');

Route::post('/login', function () {
    $data = request()->validate([
        'username' => ['required', 'email'],
        'password' => ['required', 'string'],
    ]);

    $user = User::query()->where('email', $data['username'])->first();
    if (! $user || ! Hash::check($data['password'], (string) ($user->password))) {
        throw ValidationException::withMessages(['username' => __('auth.failed')]);
    }

    $token = base64_encode($user->email.'|'.now()->timestamp);
    $expiresAt = now()->addHours(8)->toIso8601String();

    session([
        'user' => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email],
        'token' => $token,
        'expires_at' => $expiresAt,
    ]);

    return redirect()->route('dashboard');
});



Route::get('/dashboard',    fn () => Inertia::render('NewPages/Dashboard/DashboardPage'))   ->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('dashboard');
Route::get('/dashboard-v2', fn () => Inertia::render('NewPages/Dashboard/DashboardV2Page')) ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/metricas',     fn () => Inertia::render('NewPages/Dashboard/MetricsPage'))     ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/financeiro',   fn () => Inertia::render('NewPages/Dashboard/FinancialPage'))   ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/relatorios',   fn () => Inertia::render('NewPages/Dashboard/ReportsPage'))     ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/experiencia',  fn () => Inertia::render('NewPages/Dashboard/ExperiencePage'))  ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);



Route::get('/settings',     fn () => Inertia::render('NewPages/Settings/SettingsPage'))                     ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/settings/procedimentos', [\App\Http\Controllers\ServiceCategoriesController::class, 'index'])->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/users',        fn () => Inertia::render('Users/Index'))                        ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/services',     fn () => Inertia::render('Services/Index'))                     ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/sales',        fn () => Inertia::render('Sales/Index'))                        ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/sales/create', fn () => Inertia::render('Sales/Create'))                       ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/sales/{id}/edit', fn ($id) => Inertia::render('Sales/Edit', ['id' => $id]))    ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/transactions', fn () => Inertia::render('Transactions/Index'))                 ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/profile',       fn () => Inertia::render('Profile/Index'))                     ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/agenda',        fn () => Inertia::render('Agenda/Index'))                      ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/comandas',      fn () => Inertia::render('Comandas/Index'))                    ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/pacientes',     [\App\Http\Controllers\PatientsController::class, 'index'])    ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/componentes',   fn () => Inertia::render('components/Componentes'))            ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/theme-builder', fn () => Inertia::render('ThemeBuilder/Index'))                ->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::post('/logout', function () {
    session()->flush();

    return redirect()->route('login');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('logout');

Route::post('/register/business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])->name('register.business');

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
