<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAuthenticated
{
    public function handle(Request $request, Closure $next): Response
    {
        // 1. Verificar sessão tradicional (cookie)
        if ($request->session()->has('token')) {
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

        // 2. Verificar token via Authorization header (Sanctum tokens)
        $authHeader = $request->header('Authorization');
        if ($authHeader && str_starts_with($authHeader, 'Bearer ')) {
            $token = substr($authHeader, 7);

            // Validar token do Sanctum
            try {
                $tokenModel = \Laravel\Sanctum\PersonalAccessToken::findToken($token);
                if ($tokenModel && $tokenModel->tokenable) {
                    // Token válido do Sanctum, permitir acesso
                    return $next($request);
                }
            } catch (\Exception $e) {
                // Token inválido, continuar para outras verificações
            }
        }

        // 3. Verificar token via X-Auth-Token header (Sanctum tokens)
        $tokenHeader = $request->header('X-Auth-Token');
        if ($tokenHeader) {
            try {
                $tokenModel = \Laravel\Sanctum\PersonalAccessToken::findToken($tokenHeader);
                if ($tokenModel && $tokenModel->tokenable) {
                    // Token válido do Sanctum, permitir acesso
                    return $next($request);
                }
            } catch (\Exception $e) {
                // Token inválido, continuar para redirect
            }
        }

        // 4. Verificar token via X-Playwright-Auth header (para testes)
        $playwrightToken = $request->header('X-Playwright-Auth');
        if ($playwrightToken) {
            try {
                $tokenModel = \Laravel\Sanctum\PersonalAccessToken::findToken($playwrightToken);
                if ($tokenModel && $tokenModel->tokenable) {
                    // Token válido, permitir acesso
                    return $next($request);
                }
            } catch (\Exception $e) {
                // Token inválido, continuar para redirect
            }
        }

        // 5. NOVO: Verificar autenticação via frontend (para requisições web normais)
        if ($request->isMethod('GET') && !$request->ajax() && !$request->header('X-Requested-With')) {
            // Para requisições de navegação normais, verificar se há token no header de autorização do frontend
            $frontendToken = $request->header('X-Frontend-Auth');
            if ($frontendToken) {
                try {
                    // PRIMEIRO: Tentar validar como token do Sanctum (formato hash)
                    $tokenModel = \Laravel\Sanctum\PersonalAccessToken::findToken($frontendToken);
                    if ($tokenModel && $tokenModel->tokenable) {
                        // Token válido do Sanctum, criar sessão temporária
                        $user = $tokenModel->tokenable;
                        $request->session()->put('token', $frontendToken);
                        $request->session()->put('user', ['email' => $user->email, 'id' => $user->id]);
                        $request->session()->put('expires_at', now()->addHours(24));

                        return $next($request);
                    }

                    // SEGUNDO: Tentar validar como token base64 (formato email|timestamp)
                    $decoded = base64_decode($frontendToken, true);
                    if ($decoded !== false) {
                        [$email, $timestamp] = explode('|', $decoded, 2);

                        // Verificar se o token não expirou (24 horas)
                        if (now()->timestamp - $timestamp < 86400) {
                            // Verificar se o usuário existe
                            $user = \App\Models\User::where('email', $email)->first();
                            if ($user) {
                                // Criar sessão temporária para este request
                                $request->session()->put('token', $frontendToken);
                                $request->session()->put('user', ['email' => $email, 'id' => $user->id]);
                                $request->session()->put('expires_at', now()->addHours(24));

                                return $next($request);
                            }
                        }
                    }
                } catch (\Exception $e) {
                    // Token inválido, continuar para redirect
                }
            }
        }

        // Nenhuma autenticação válida encontrada
        return redirect()->route('login');
    }
}
