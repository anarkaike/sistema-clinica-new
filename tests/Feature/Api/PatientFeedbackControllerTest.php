<?php

namespace Tests\Feature\Api;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\PatientFeedback;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PatientFeedbackControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
        ]);

        $feedback1 = PatientFeedback::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'rating' => 5,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $feedback2 = PatientFeedback::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patient-feedbacks?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_patient_feedback(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'rating' => 5,
            'comment' => 'Excelente atendimento!',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/patient-feedbacks', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('patient_feedbacks', [
            'business_id' => $ctx['business']->business_id,
            'appointment_id' => $appointment->appointment_id,
            'rating' => 5,
            'comment' => 'Excelente atendimento!',
        ]);
    }

    public function test_update_modifies_patient_feedback(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
        ]);
        $feedback = PatientFeedback::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'rating' => 3,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'rating' => 5,
            'comment' => 'Comentário atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/patient-feedbacks/'.$feedback->patient_feedback_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('patient_feedbacks', [
            'patient_feedback_id' => $feedback->patient_feedback_id,
            'rating' => 5,
            'comment' => 'Comentário atualizado',
        ]);
    }

    public function test_delete_removes_patient_feedback(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
        ]);
        $feedback = PatientFeedback::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/patient-feedbacks/'.$feedback->patient_feedback_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('patient_feedbacks', [
            'patient_feedback_id' => $feedback->patient_feedback_id,
        ]);
    }

    public function test_show_returns_patient_feedback(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
        ]);
        $feedback = PatientFeedback::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'rating' => 4,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patient-feedbacks/'.$feedback->patient_feedback_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.patient_feedback_id', $feedback->patient_feedback_id);
        $res->assertJsonPath('data.rating', 4);
    }
}
