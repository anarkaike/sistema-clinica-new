<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class LoginController extends Controller
{
    public function store(LoginRequest $request): RedirectResponse
    {
        Log::info('LoginController store called', ['email' => $request->input('email')]);

        $authSuccess = Auth::attempt(
            $request->only('email', 'password'),
            $request->boolean('remember')
        );

        Log::info('Auth attempt result', ['success' => $authSuccess, 'email' => $request->input('email')]);

        if ($authSuccess) {
            $request->session()->regenerate();

            $user = Auth::user();
            $membership = $user->memberships()->with('business')->first();

            if ($membership) {
                session(['business_id' => $membership->business_id]);
                session(['business_slug' => $membership->business->slug]);

                return redirect()->intended("/{$membership->business->slug}/dashboard");
            }

            return redirect()->intended('/dashboard');
        }

        return back()->withErrors([
            'email' => __('auth.failed'),
        ])->onlyInput('email');
    }
}
