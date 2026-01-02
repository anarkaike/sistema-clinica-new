<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        if (Auth::attempt($request->only('email', 'password'), $request->boolean('remember'))) {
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
