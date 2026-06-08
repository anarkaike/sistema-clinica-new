<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\PatientFeedback;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class PatientFeedbackStoreTest extends TestCase
{
    use RefreshesPostgresDatabase;

    /**
     * @return array{business:Business,businessUnit:BusinessUnit,token:string,patient:UserPatient}
     */
    private function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $patient = UserPatient::factory()->create();

        return [
            'business' => $business,
            'businessUnit' => $businessUnit,
            'token' => $user->createToken('test')->plainTextToken,
            'patient' => $patient,
        ];
    }

    public function test_feedback_is_stored_with_nps_and_complaint(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $ctx['patient']->user_patient_id,
            'nps_score' => 9,
            'rating' => 5,
            'comment' => 'Atendimento excelente',
            'is_complaint' => false,
        ];

        $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/patient-feedbacks', $payload)
            ->assertStatus(201);

        $this->assertTrue(
            PatientFeedback::where('business_id', $ctx['business']->business_id)
                ->where('user_patient_id', $ctx['patient']->user_patient_id)
                ->where('nps_score', 9)
                ->where('rating', 5)
                ->where('is_complaint', false)
                ->exists()
        );
    }

    public function test_nps_score_out_of_range_is_rejected(): void
    {
        $ctx = $this->bootTenant();

        $this->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/patient-feedbacks', [
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'user_patient_id' => $ctx['patient']->user_patient_id,
                'nps_score' => 11,
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('nps_score');
    }
}
