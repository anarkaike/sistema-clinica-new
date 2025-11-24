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

Route::get('/users', function () {
    return Inertia::render('Users/Index');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class);

Route::post('/logout', function () {
    session()->flush();
    return redirect()->route('login');
})->middleware(\App\Http\Middleware\EnsureAuthenticated::class)->name('logout');

Route::post('/register/clinic', [\App\Http\Controllers\Auth\ClinicRegistrationController::class, 'store'])->name('register.clinic');
