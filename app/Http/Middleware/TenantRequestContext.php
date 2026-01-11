<?php

namespace App\Http\Middleware;

use App\Services\TenantContext;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class TenantRequestContext
{
    public function handle(Request $request, Closure $next)
    {
        // Bypass tenant context for public docs endpoints (evita 403 em testes)
        if ($request->is('api/v1/docs*')) {
            return $next($request);
        }

        $requestId = (string) ($request->header('X-Request-Id') ?: Str::uuid()->toString());
        $tenant = TenantContext::fromRequest($request);
        $businessId = $tenant->businessId();

        Log::withContext([
            'request_id' => $requestId,
            'tenant_id' => $businessId,
            'user_id' => optional($request->user())->id,
            'route' => $request->path(),
            'method' => $request->method(),
            'locale' => app()->getLocale(),
        ]);

        if ($businessId) {
            \Illuminate\Support\Facades\Config::set('cache.prefix', 'business_'.$businessId);
            if (method_exists($request, 'hasSession') && $request->hasSession()) {
                \Illuminate\Support\Facades\Config::set('session.cookie', 'sess_business_'.$businessId);
                $session = $request->session();
                $session->put('business_id', $businessId);

                // Otimização: Cachear business_locale em sessão para evitar query em toda requisição
                try {
                    $cachedLocale = $session->get('business_locale');
                    $cachedBusinessId = $session->get('cached_business_locale_id');

                    // Só busca se não tem cache ou mudou de business
                    if (!$cachedLocale || $cachedBusinessId !== $businessId) {
                        $row = \Illuminate\Support\Facades\DB::table('businesses')
                            ->select('locale')
                            ->where('business_id', $businessId)
                            ->first();
                        $loc = $row?->locale ?? null;
                        if (is_string($loc) && $loc !== '') {
                            $session->put('business_locale', $loc);
                            $session->put('cached_business_locale_id', $businessId);
                        }
                    }
                } catch (\Throwable $e) {
                }
            }
        }
        $response = $next($request);
        if (method_exists($response, 'header')) {
            $response->header('X-Request-Id', $requestId);
            $response->header('X-Locale', app()->getLocale());
        }

        return $response;
    }
}
