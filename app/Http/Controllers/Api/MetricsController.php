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

    /**
     * KPIs operacionais (agenda) para o tenant corrente.
     */
    public function operational(Request $request): JsonResponse
    {
        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        return response()->json([
            'data' => $this->metrics->operationalMetrics((int) $businessId),
        ]);
    }

    /**
     * KPIs de relatório (faturamento + agenda) para o tenant corrente.
     */
    public function reports(Request $request): JsonResponse
    {
        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        return response()->json([
            'data' => $this->metrics->reportsMetrics((int) $businessId),
        ]);
    }

    /**
     * KPIs financeiros para o tenant corrente.
     */
    public function financial(Request $request): JsonResponse
    {
        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        return response()->json([
            'data' => $this->metrics->financialMetrics((int) $businessId),
        ]);
    }

    /**
     * KPIs de experiência do paciente para o tenant corrente.
     */
    public function experience(Request $request): JsonResponse
    {
        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        return response()->json([
            'data' => $this->metrics->experienceMetrics((int) $businessId),
        ]);
    }
}
