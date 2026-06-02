<?php

namespace Tests\Feature\Metrics;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Lookup;
use App\Models\Sale;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Services\MetricsService;
use Illuminate\Support\Carbon;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class DashboardMetricsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_dashboard_metrics_are_scoped_and_aggregated(): void
    {
        $business = Business::factory()->create();
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);
        $user = User::factory()->create();
        $patient = UserPatient::factory()->create();

        // Outro tenant (não deve contar)
        $other = Business::factory()->create();
        Sale::factory()->create(['business_id' => $other->business_id, 'final_amount' => 999]);

        // Vendas do tenant no mês: 100 + 200 = 300, ticket médio 150
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 100, 'created_at' => now()]);
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 200, 'created_at' => now()]);

        $confirmed = Lookup::create(['type' => 'appointment_status', 'value' => 'confirmed', 'label' => 'Confirmado', 'is_active' => true]);
        $noShow = Lookup::create(['type' => 'appointment_status', 'value' => 'no_show', 'label' => 'No-show', 'is_active' => true]);

        $base = [
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'user_patient_id' => $patient->user_patient_id,
            'service_id' => $service->service_id,
        ];

        Appointment::factory()->create($base + ['start_time' => now(), 'end_time' => now()->addHour(), 'status_lookup_id' => $confirmed->lookup_id]);
        Appointment::factory()->create($base + ['start_time' => now()->addHours(2), 'end_time' => now()->addHours(3), 'status_lookup_id' => $noShow->lookup_id]);
        Appointment::factory()->create($base + ['start_time' => now()->addHours(4), 'end_time' => now()->addHours(5), 'status_lookup_id' => null]);

        $metrics = app(MetricsService::class)->dashboardMetrics($business->business_id);

        $this->assertEquals(300.0, $metrics['revenue']);
        $this->assertEquals(2, $metrics['sales_count']);
        $this->assertEquals(150.0, $metrics['average_ticket']);
        $this->assertEquals(3, $metrics['appointments']);
        $this->assertEquals(1, $metrics['appointments_confirmed']);
        $this->assertEquals(1, $metrics['appointments_no_show']);
        $this->assertEquals(1, $metrics['active_patients']);
    }
}
