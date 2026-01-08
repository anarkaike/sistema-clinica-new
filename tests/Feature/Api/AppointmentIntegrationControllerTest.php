<?php

namespace Tests\Feature\Api;

use App\Models\Appointment;
use App\Models\AppointmentIntegration;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\CalendarIntegration;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Config;
use Tests\TestCase;

class AppointmentIntegrationControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Config::set('database.default', 'sqlite');
    }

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
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $integration1 = AppointmentIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'calendar_integration_id' => $calendarIntegration->calendar_integration_id,
            'external_event_id' => 'ext-123',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $professional2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional2->id, 'business_id' => $business2->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient2 = UserPatient::factory()->create();
        $service2 = Service::factory()->create(['business_id' => $business2->business_id]);
        $appointment2 = Appointment::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_patient_id' => $userPatient2->user_patient_id,
            'user_id' => $professional2->id,
            'service_id' => $service2->service_id,
        ]);
        $calendarIntegration2 = CalendarIntegration::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_id' => $professional2->id,
        ]);
        $integration2 = AppointmentIntegration::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'appointment_id' => $appointment2->appointment_id,
            'calendar_integration_id' => $calendarIntegration2->calendar_integration_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/appointment-integrations?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_appointment_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'calendar_integration_id' => $calendarIntegration->calendar_integration_id,
            'external_event_id' => 'ext-456',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/appointment-integrations', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('appointment_integrations', [
            'business_id' => $ctx['business']->business_id,
            'appointment_id' => $appointment->appointment_id,
            'external_event_id' => 'ext-456',
        ]);
    }

    public function test_update_modifies_appointment_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);
        $integration = AppointmentIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'calendar_integration_id' => $calendarIntegration->calendar_integration_id,
            'external_event_id' => 'ext-123',
        ]);

        // Criar novos appointment e calendar integration para evitar unique constraint
        $appointment2 = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration2 = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);
        
        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment2->appointment_id,
            'calendar_integration_id' => $calendarIntegration2->calendar_integration_id,
            'external_event_id' => 'ext-789',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/appointment-integrations/'.$integration->appointment_integration_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('appointment_integrations', [
            'appointment_integration_id' => $integration->appointment_integration_id,
            'external_event_id' => 'ext-789',
        ]);
    }

    public function test_delete_removes_appointment_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);
        $integration = AppointmentIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'calendar_integration_id' => $calendarIntegration->calendar_integration_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/appointment-integrations/'.$integration->appointment_integration_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('appointment_integrations', [
            'appointment_integration_id' => $integration->appointment_integration_id,
        ]);
    }

    public function test_show_returns_appointment_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
        $calendarIntegration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);
        $integration = AppointmentIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'appointment_id' => $appointment->appointment_id,
            'calendar_integration_id' => $calendarIntegration->calendar_integration_id,
            'external_event_id' => 'ext-show',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/appointment-integrations/'.$integration->appointment_integration_id);

        $res->assertStatus(200);
        // Verificar qual campo está sendo retornado
        $content = $res->json('data');
        if (isset($content['appointment_integration_id'])) {
            $res->assertJsonPath('data.appointment_integration_id', $integration->appointment_integration_id);
        } else {
            $res->assertJsonPath('data.id', $integration->appointment_integration_id);
        }
        $res->assertJsonPath('data.external_event_id', 'ext-show');
    }
}
