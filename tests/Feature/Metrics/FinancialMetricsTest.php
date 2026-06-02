<?php

namespace Tests\Feature\Metrics;

use App\Models\Business;
use App\Models\Lookup;
use App\Models\MercadoPagoSubscription;
use App\Models\Sale;
use App\Services\MetricsService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class FinancialMetricsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_financial_metrics_are_aggregated(): void
    {
        $business = Business::factory()->create();

        $paid = Lookup::create(['type' => 'sale_status', 'value' => 'paid', 'label' => 'Pago', 'is_active' => true]);
        $pending = Lookup::create(['type' => 'sale_status', 'value' => 'pending', 'label' => 'Pendente', 'is_active' => true]);
        $cancelled = Lookup::create(['type' => 'sale_status', 'value' => 'cancelled', 'label' => 'Cancelada', 'is_active' => true]);

        // Período corrente: 100 (pago) + 300 (pendente) = 400; cancelada não conta.
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 100, 'status_lookup_id' => $paid->lookup_id, 'created_at' => now()]);
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 300, 'status_lookup_id' => $pending->lookup_id, 'created_at' => now()]);
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 999, 'status_lookup_id' => $cancelled->lookup_id, 'created_at' => now()]);

        // Período anterior (meio do mês passado): 200 -> usado no cálculo de crescimento.
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 200, 'status_lookup_id' => $paid->lookup_id, 'created_at' => now()->startOfMonth()->subDays(15)]);

        // Assinaturas: só 'authorized' contam (50 + 70 = 120).
        $this->subscription($business->business_id, 'authorized', 50);
        $this->subscription($business->business_id, 'authorized', 70);
        $this->subscription($business->business_id, 'paused', 999);

        $m = app(MetricsService::class)->financialMetrics($business->business_id);

        $this->assertEquals(400.0, $m['total_revenue']);     // 100 + 300
        $this->assertEquals(200.0, $m['average_ticket']);    // 400 / 2 vendas
        $this->assertEquals(300.0, $m['pending_value']);     // venda pendente
        $this->assertEquals(120.0, $m['recurring_revenue']); // assinaturas ativas
        $this->assertEquals(100.0, $m['growth']);            // (400 - 200) / 200 * 100
    }

    public function test_growth_is_zero_without_previous_revenue(): void
    {
        $business = Business::factory()->create();
        $paid = Lookup::create(['type' => 'sale_status', 'value' => 'paid', 'label' => 'Pago', 'is_active' => true]);
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 500, 'status_lookup_id' => $paid->lookup_id, 'created_at' => now()]);

        $m = app(MetricsService::class)->financialMetrics($business->business_id);

        $this->assertEquals(500.0, $m['total_revenue']);
        $this->assertEquals(0.0, $m['growth']);
        $this->assertEquals(0.0, $m['recurring_revenue']);
        $this->assertEquals(0.0, $m['pending_value']);
    }

    private function subscription(int $businessId, string $status, float $amount): void
    {
        MercadoPagoSubscription::create([
            'business_id' => $businessId,
            'preapproval_id' => 'pre_'.uniqid(),
            'status' => $status,
            'amount' => $amount,
        ]);
    }
}
