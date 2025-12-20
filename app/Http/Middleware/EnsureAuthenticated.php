<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAuthenticated
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->session()->has('token')) {
            return redirect()->route('login');
        }

        // Valida expiração do token
        $expiresAt = $request->session()->get('expires_at');
        if ($expiresAt && now()->greaterThan(\Carbon\Carbon::parse($expiresAt))) {
            $request->session()->flush();
            return redirect()->route('login');
        }

        // Valida se o token corresponde ao usuário da sessão
        $token = $request->session()->get('token');
        $user = $request->session()->get('user');
        
        if ($token && $user && isset($user['email'])) {
            // Verifica se o token foi gerado para este email
            $decoded = base64_decode($token, true);
            if ($decoded === false || !str_starts_with($decoded, $user['email'].'|')) {
                $request->session()->flush();
                return redirect()->route('login');
            }
        }

        return $next($request);
    }
}
