<?php

namespace Tests\Feature\Api;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppointmentControllerTest extends TestCase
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
        
        $appointment1 = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $appointment2 = Appointment::factory()->create([
            'business_id' => $business2->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'status' => 'scheduled',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/appointments?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_appointment(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);

        $payload = [
            'user_patient_id' => $userPatient->user_patient_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'start_time' => now()->addDay()->toIso8601String(),
            'end_time' => now()->addDay()->addHour()->toIso8601String(),
            'status' => 'scheduled',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/appointments', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('appointments', [
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/appointments', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['user_patient_id', 'business_id', 'business_unit_id', 'user_id', 'service_id', 'start_time', 'end_time', 'status']);
    }

    public function test_update_modifies_appointment(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);

        $payload = [
            'user_patient_id' => $userPatient->user_patient_id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'start_time' => now()->addDays(2)->toIso8601String(),
            'end_time' => now()->addDays(2)->addHour()->toIso8601String(),
            'status' => 'completed',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/appointments/'.$appointment->appointment_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('appointments', [
            'appointment_id' => $appointment->appointment_id,
            'status' => 'completed',
        ]);
    }

    public function test_delete_removes_appointment(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/appointments/'.$appointment->appointment_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('appointments', [
            'appointment_id' => $appointment->appointment_id,
        ]);
    }

    public function test_show_returns_appointment(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $ctx['user']->id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/appointments/'.$appointment->appointment_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.appointment_id', $appointment->appointment_id);
        $res->assertJsonPath('data.status', 'scheduled');
    }
}
