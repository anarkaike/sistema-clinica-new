<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Services\TenantContext;

class TenantRequestContext
{
    public function handle(Request $request, Closure $next)
    {
        $requestId = (string)($request->header('X-Request-Id') ?: Str::uuid()->toString());
        $tenant = TenantContext::fromRequest($request);
        $businessId = $tenant->businessId();

        Log::withContext([
            'request_id' => $requestId,
            'tenant_id' => $businessId,
            'user_id' => optional($request->user())->id,
            'route' => $request->path(),
            'method' => $request->method(),
        ]);

        if ($businessId) {
            \Illuminate\Support\Facades\Config::set('cache.prefix', 'business_'.$businessId);
            if (function_exists('session')) {
                \Illuminate\Support\Facades\Config::set('session.cookie', 'sess_business_'.$businessId);
                if (session()) {
                    session()->put('business_id', $businessId);
                }
            }
        }
        $response = $next($request);
        if (method_exists($response, 'header')) {
            $response->header('X-Request-Id', $requestId);
        }
        return $response;
    }
}
