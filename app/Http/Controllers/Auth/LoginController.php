<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function store(Request $request)
    {
        \Illuminate\Support\Facades\Log::info('LoginController store called', ['email' => $request->input('email')]);

        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        $authSuccess = Auth::attempt($request->only('email', 'password'), $request->boolean('remember'));
        \Illuminate\Support\Facades\Log::info('Auth attempt result', ['success' => $authSuccess, 'email' => $request->input('email')]);

        if ($authSuccess) {
            $request->session()->regenerate();

            // Set business context if user has membership
            $user = Auth::user();
            $membership = $user->memberships()->with('business')->first();

            if ($membership) {
                session(['business_id' => $membership->business_id]);
                session(['business_slug' => $membership->business->slug]);
            }

            // Redirect to tenant dashboard if user has business
            if ($membership) {
                $slug = $membership->business->slug;
                return redirect()->intended("/{$slug}/dashboard");
            } else {
                return redirect()->intended('/dashboard');
            }
        }

        return back()->withErrors([
            'email' => __('auth.failed'),
        ])->onlyInput('email');
    }
}
