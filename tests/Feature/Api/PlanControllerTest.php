<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PlanControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_returns_all_plans(): void
    {
        $ctx = $this->bootTenant();
        $plan1 = Plan::factory()->create(['name' => 'Plano Básico']);
        $plan2 = Plan::factory()->create(['name' => 'Plano Premium']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/plans');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_plan(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Plano',
            'description' => 'Descrição do novo plano',
            'price' => 99.99,
            'billing_cycle' => 'monthly',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/plans', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('plans', [
            'name' => 'Novo Plano',
            'price' => 99.99,
            'is_active' => true,
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/plans', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['name', 'is_active']);
    }

    public function test_store_enforces_unique_name(): void
    {
        $ctx = $this->bootTenant();
        $existingPlan = Plan::factory()->create(['name' => 'Plano Existente']);

        $payload = [
            'name' => 'Plano Existente',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/plans', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['name']);
    }

    public function test_update_modifies_plan(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create(['name' => 'Plano Original']);

        $payload = [
            'name' => 'Plano Atualizado',
            'description' => 'Nova descrição',
            'price' => 149.99,
            'billing_cycle' => 'yearly',
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/plans/'.$plan->plan_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('plans', [
            'plan_id' => $plan->plan_id,
            'name' => 'Plano Atualizado',
            'price' => 149.99,
        ]);
    }

    public function test_delete_removes_plan(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create(['name' => 'Plano para Deletar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/plans/'.$plan->plan_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('plans', [
            'plan_id' => $plan->plan_id,
        ]);
    }

    public function test_show_returns_plan(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create(['name' => 'Plano para Visualizar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/plans/'.$plan->plan_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.plan_id', $plan->plan_id);
        $res->assertJsonPath('data.name', 'Plano para Visualizar');
    }
}
