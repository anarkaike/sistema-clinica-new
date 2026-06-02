<?php

namespace App\Http\Middleware;

use App\Models\Business;
use App\Services\TenantContext;
use Closure;
use Illuminate\Http\Request;

/**
 * Bloqueia o acesso quando o tenant está suspenso por inadimplência
 * (businesses.blocked_at preenchido).
 *
 * Opt-in: aplique via alias `business.active` apenas em grupos de rotas
 * operacionais — NÃO em rotas de billing/pagamento, para que o tenant
 * consiga regularizar.
 */
class EnsureBusinessNotBlocked
{
    public function handle(Request $request, Closure $next)
    {
        $businessId = TenantContext::fromRequest($request)->businessId();

        if ($businessId) {
            $business = Business::find($businessId);

            if ($business && $business->isBlocked()) {
                return response()->json([
                    'type' => 'about:blank',
                    'title' => 'Payment Required',
                    'status' => 402,
                    'detail' => 'Acesso suspenso por pendência de pagamento. Regularize a assinatura para continuar.',
                    'reason' => $business->blocked_reason,
                ], 402);
            }
        }

        return $next($request);
    }
}
