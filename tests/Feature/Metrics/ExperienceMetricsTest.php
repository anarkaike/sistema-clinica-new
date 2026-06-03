<?php

namespace Tests\Feature\Metrics;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\PatientFeedback;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Services\MetricsService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ExperienceMetricsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_experience_metrics_are_aggregated(): void
    {
        $business = Business::factory()->create();
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        // Feedbacks NPS: 3 promotores (9,10,10), 1 passivo (7), 1 detrator (3) => 5 respostas.
        // NPS = (3 - 1) / 5 * 100 = 40; recomendações = 3 / 5 * 100 = 60.
        foreach ([9, 10, 10, 7, 3] as $score) {
            $this->feedback($business->business_id, $unit->business_unit_id, ['nps_score' => $score, 'rating' => null]);
        }

        // Avaliações: média de 4 e 5 = 4.5.
        $this->feedback($business->business_id, $unit->business_unit_id, ['nps_score' => null, 'rating' => 4]);
        $this->feedback($business->business_id, $unit->business_unit_id, ['nps_score' => null, 'rating' => 5]);

        // Reclamações: 2.
        $this->feedback($business->business_id, $unit->business_unit_id, ['is_complaint' => true]);
        $this->feedback($business->business_id, $unit->business_unit_id, ['is_complaint' => true]);

        // Agenda: 1 paciente recorrente (veio antes) + 1 novo => taxa de retorno 50%.
        $service = Service::factory()->create(['business_id' => $business->business_id, 'business_unit_id' => $unit->business_unit_id]);
        $user = User::factory()->create();
        $returning = UserPatient::factory()->create();
        $fresh = UserPatient::factory()->create();
        $base = [
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
        ];
        Appointment::factory()->create($base + ['user_patient_id' => $returning->user_patient_id, 'start_time' => now()->startOfMonth()->subDays(10), 'end_time' => now()->startOfMonth()->subDays(10)->addHour()]);
        Appointment::factory()->create($base + ['user_patient_id' => $returning->user_patient_id, 'start_time' => now(), 'end_time' => now()->addHour()]);
        Appointment::factory()->create($base + ['user_patient_id' => $fresh->user_patient_id, 'start_time' => now()->addHours(2), 'end_time' => now()->addHours(3)]);

        $m = app(MetricsService::class)->experienceMetrics($business->business_id);

        $this->assertEquals(40.0, $m['nps_score']);
        $this->assertEquals(60.0, $m['recommendations']);
        $this->assertEquals(4.5, $m['average_rating']);
        $this->assertEquals(2, $m['complaints']);
        $this->assertEquals(1, $m['new_patients']);
        $this->assertEquals(50.0, $m['return_rate']);
    }

    public function test_metrics_are_zero_without_feedback(): void
    {
        $business = Business::factory()->create();

        $m = app(MetricsService::class)->experienceMetrics($business->business_id);

        $this->assertEquals(0.0, $m['nps_score']);
        $this->assertEquals(0.0, $m['recommendations']);
        $this->assertEquals(0.0, $m['average_rating']);
        $this->assertEquals(0, $m['complaints']);
        $this->assertEquals(0.0, $m['return_rate']);
    }

    private function feedback(int $businessId, int $unitId, array $attrs = []): void
    {
        PatientFeedback::factory()->create(array_merge([
            'business_id' => $businessId,
            'business_unit_id' => $unitId,
            'user_patient_id' => UserPatient::factory(),
            'rating' => null,
            'nps_score' => null,
            'is_complaint' => false,
            'created_at' => now(),
        ], $attrs));
    }
}
