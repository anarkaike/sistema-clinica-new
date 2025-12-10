<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect('/login');
});

Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');

Route::post('/login', function () {
    request()->validate([
        'username' => 'required',
        'password' => 'required',
    ]);

    $user = [
        'id' => 1,
        'name' => request('username'),
    ];
    $token = base64_encode(request('username') . '|' . now()->timestamp);
    $expiresAt = now()->addHours(8)->toIso8601String();

    session([
        'user' => $user,
        'token' => $token,
        'expires_at' => $expiresAt,
    ]);

    return redirect()->route('dashboard');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('dashboard');

Route::get('/settings', function () {
    return Inertia::render('Settings/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/settings/procedimentos', [\App\Http\Controllers\ServiceCategoriesController::class, 'index'])->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/users', function () {
    return Inertia::render('Users/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/users/create', function () { return Inertia::render('Users/Create'); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/users/{id}/edit', function ($id) { return Inertia::render('Users/Edit', ['id' => $id]); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/services', function () {
    return Inertia::render('Services/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/services/create', function () { return Inertia::render('Services/Create'); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/services/{id}/edit', function ($id) { return Inertia::render('Services/Edit', ['id' => $id]); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/service-packages', function () {
    return Inertia::render('ServicePackages/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/service-packages/create', function () { return Inertia::render('ServicePackages/Create'); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/service-packages/{id}/edit', function ($id) { return Inertia::render('ServicePackages/Edit', ['id' => $id]); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients', function () {
    return Inertia::render('Patients/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients/create', function () { return Inertia::render('Patients/Create'); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/patients/{id}/edit', function ($id) { return Inertia::render('Patients/Edit', ['id' => $id]); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/roles', function () {
    return Inertia::render('Roles/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/roles/create', function () { return Inertia::render('Roles/Create'); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/roles/{id}/edit', function ($id) { return Inertia::render('Roles/Edit', ['id' => $id]); })->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::get('/profile', function () {
    return Inertia::render('Profile/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/agenda', fn() => Inertia::render('Agenda/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/comandas', fn() => Inertia::render('Comandas/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/pacientes', [\App\Http\Controllers\PatientsController::class, 'index'])->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/dashboard-v2', fn() => Inertia::render('DashboardV2'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/metricas', fn() => Inertia::render('Metricas'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/financeiro', fn() => Inertia::render('Financeiro'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/relatorios', fn() => Inertia::render('Relatorios'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/experiencia', fn() => Inertia::render('Experiencia/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/componentes', fn() => Inertia::render('components/Componentes'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);
Route::get('/theme-builder', fn() => Inertia::render('ThemeBuilder/Index'))->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::post('/logout', function () {
    session()->flush();
    return redirect()->route('login');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('logout');

Route::post('/register/clinic', [\App\Http\Controllers\Auth\ClinicRegistrationController::class, 'store'])->name('register.clinic');
Route::post('/locale', function () {
    request()->validate(['locale' => 'required|string|in:pt-BR,en-US']);
    $locale = request('locale');
    session(['locale' => $locale]);
    try {
        if (auth()->check()) {
            auth()->user()->forceFill(['preferred_locale' => $locale])->save();
        } else {
            $user = session('user');
            if (is_array($user)) session(['user' => array_merge($user, ['preferred_locale' => $locale])]);
        }
    } catch (\Throwable $e) {}
    return response()->json(['ok' => true, 'locale' => $locale]);
});

Route::get('/debug/locale', function () { return response()->json(['locale' => app()->getLocale()]); });
