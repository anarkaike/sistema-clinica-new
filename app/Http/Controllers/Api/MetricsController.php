<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MetricsService;
use App\Services\TenantContext;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MetricsController extends Controller
{
    public function __construct(private readonly MetricsService $metrics) {}

    /**
     * KPIs do dashboard para o tenant corrente (mês corrente por padrão).
     */
    public function dashboard(Request $request): JsonResponse
    {
        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        return response()->json([
            'data' => $this->metrics->dashboardMetrics((int) $businessId),
        ]);
    }
}
