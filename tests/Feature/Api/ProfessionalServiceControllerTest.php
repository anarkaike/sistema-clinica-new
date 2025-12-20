<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\ProfessionalService;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfessionalServiceControllerTest extends TestCase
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
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $professional1 = User::factory()->create();
        $professional2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $professional2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        ProfessionalService::factory()->create([
            'user_id' => $professional1->id,
            'service_id' => $service1->service_id,
        ]);
        ProfessionalService::factory()->create([
            'user_id' => $professional2->id,
            'service_id' => $service2->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/professional-services');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_professional_service(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/professional-services', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('professional_services', [
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
    }

    public function test_update_modifies_professional_service(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $professionalService = ProfessionalService::factory()->create([
            'user_id' => $professional->id,
            'service_id' => $service1->service_id,
        ]);

        $payload = [
            'user_id' => $professional->id,
            'service_id' => $service2->service_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/professional-services/'.$professionalService->user_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('professional_services', [
            'user_id' => $professional->id,
            'service_id' => $service2->service_id,
        ]);
    }

    public function test_delete_removes_professional_service(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $professionalService = ProfessionalService::factory()->create([
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/professional-services/'.$professionalService->user_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('professional_services', [
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);
    }

    public function test_show_returns_professional_service(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $professionalService = ProfessionalService::factory()->create([
            'user_id' => $professional->id,
            'service_id' => $service->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/professional-services/'.$professionalService->user_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.user_id', $professional->id);
        $res->assertJsonPath('data.service_id', $service->service_id);
    }
}
