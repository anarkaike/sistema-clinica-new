<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Cache;

class EnsureAuthenticated
{
    /**
     * Cache para validação de token (5 minutos)
     */
    private function getCachedTokenValidation(string $token, ?string $userEmail): bool
    {
        if (!$token || !$userEmail) {
            return false;
        }

        $cacheKey = "token_validation_" . md5($token . $userEmail);

        return Cache::remember($cacheKey, 300, function () use ($token, $userEmail) {
            $decoded = base64_decode($token, true);
            return $decoded !== false && str_starts_with($decoded, $userEmail . '|');
        });
    }

    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->session()->has('token')) {
            return redirect()->route('login');
        }

        // Valida expiração do token (com cache)
        $expiresAt = $request->session()->get('expires_at');
        if ($expiresAt) {
            $cacheKey = "token_expiry_" . $expiresAt;
            $isExpired = Cache::remember($cacheKey, 60, function () use ($expiresAt) {
                return now()->greaterThan(\Carbon\Carbon::parse($expiresAt));
            });

            if ($isExpired) {
                $request->session()->flush();
                return redirect()->route('login');
            }
        }

        // Valida se o token corresponde ao usuário da sessão (com cache)
        $token = $request->session()->get('token');
        $user = $request->session()->get('user');

        if ($token && $user && isset($user['email'])) {
            if (!$this->getCachedTokenValidation($token, $user['email'])) {
                $request->session()->flush();
                return redirect()->route('login');
            }
        }

        return $next($request);
    }
}
