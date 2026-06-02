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
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class OperationalReportsMetricsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    private function statuses(): array
    {
        $values = ['confirmed', 'completed', 'no_show', 'rescheduled', 'canceled'];
        $ids = [];
        foreach ($values as $v) {
            $ids[$v] = Lookup::create([
                'type' => 'appointment_status',
                'value' => $v,
                'label' => ucfirst($v),
                'is_active' => true,
            ])->lookup_id;
        }

        return $ids;
    }

    public function test_operational_metrics_are_aggregated(): void
    {
        $business = Business::factory()->create();
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);
        $user = User::factory()->create();
        $s = $this->statuses();

        $existing = UserPatient::factory()->create();
        $new1 = UserPatient::factory()->create();
        $new2 = UserPatient::factory()->create();

        $base = [
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
        ];

        // Paciente "existente": agendamento no mês anterior (antes da janela).
        Appointment::factory()->create($base + [
            'user_patient_id' => $existing->user_patient_id,
            'start_time' => now()->subMonth(),
            'end_time' => now()->subMonth()->addHour(),
            'status_lookup_id' => $s['completed'],
        ]);

        // Janela corrente: 5 agendamentos.
        Appointment::factory()->create($base + ['user_patient_id' => $existing->user_patient_id, 'start_time' => now(), 'end_time' => now()->addHour(), 'status_lookup_id' => $s['completed']]);
        Appointment::factory()->create($base + ['user_patient_id' => $new1->user_patient_id, 'start_time' => now()->addHours(2), 'end_time' => now()->addHours(3), 'status_lookup_id' => $s['confirmed']]);
        Appointment::factory()->create($base + ['user_patient_id' => $new2->user_patient_id, 'start_time' => now()->addHours(4), 'end_time' => now()->addHours(5), 'status_lookup_id' => $s['no_show']]);
        Appointment::factory()->create($base + ['user_patient_id' => $existing->user_patient_id, 'start_time' => now()->addHours(6), 'end_time' => now()->addHours(7), 'status_lookup_id' => $s['rescheduled']]);
        Appointment::factory()->create($base + ['user_patient_id' => $new1->user_patient_id, 'start_time' => now()->addHours(8), 'end_time' => now()->addHours(9), 'status_lookup_id' => $s['canceled']]);

        $m = app(MetricsService::class)->operationalMetrics($business->business_id);

        $this->assertEquals(5, $m['total_appointments']);
        $this->assertEquals(40.0, $m['confirmation_rate']); // confirmed + completed = 2 / 5
        $this->assertEquals(20.0, $m['no_show_rate']);       // 1 / 5
        $this->assertEquals(1, $m['reschedules']);
        $this->assertEquals(1, $m['cancellations']);
        $this->assertEquals(2, $m['new_patients']);          // new1 + new2
        $this->assertEquals(60.0, $m['avg_time_per_consult']); // único completed = 60 min
    }

    public function test_reports_metrics_are_aggregated(): void
    {
        $business = Business::factory()->create();
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);
        $user = User::factory()->create();
        $s = $this->statuses();
        $patient = UserPatient::factory()->create();

        // Outro tenant não conta.
        $other = Business::factory()->create();
        Sale::factory()->create(['business_id' => $other->business_id, 'final_amount' => 999]);

        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 100, 'created_at' => now()]);
        Sale::factory()->create(['business_id' => $business->business_id, 'final_amount' => 200, 'created_at' => now()]);

        Appointment::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'user_patient_id' => $patient->user_patient_id,
            'service_id' => $service->service_id,
            'start_time' => now(),
            'end_time' => now()->addHour(),
            'status_lookup_id' => $s['confirmed'],
        ]);

        $m = app(MetricsService::class)->reportsMetrics($business->business_id);

        $this->assertEquals(300.0, $m['total_revenue']);
        $this->assertEquals(1, $m['appointments']);
        $this->assertEquals(1, $m['new_patients']);
        $this->assertEquals(150.0, $m['average_ticket']);
    }
}
