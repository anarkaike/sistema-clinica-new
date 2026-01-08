<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Module;
use App\Models\Plan;
use App\Models\PlanModule;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class PlanModuleControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_index_returns_all_plan_modules(): void
    {
        $ctx = $this->bootTenant();
        $module1 = Module::factory()->create();
        $module2 = Module::factory()->create();
        $plan1 = Plan::factory()->create();
        $plan2 = Plan::factory()->create();

        PlanModule::factory()->create(['plan_id' => $plan1->plan_id, 'module_id' => $module1->module_id]);
        PlanModule::factory()->create(['plan_id' => $plan2->plan_id, 'module_id' => $module2->module_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/plan-modules');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_plan_module(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create();
        $module = Module::factory()->create();

        $payload = [
            'plan_id' => $plan->plan_id,
            'module_id' => $module->module_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/plan-modules', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('plan_modules', [
            'plan_id' => $plan->plan_id,
            'module_id' => $module->module_id,
        ]);
    }

    public function test_update_modifies_plan_module(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create();
        $module1 = Module::factory()->create();
        $module2 = Module::factory()->create();
        $planModule = PlanModule::factory()->create(['plan_id' => $plan->plan_id, 'module_id' => $module1->module_id]);

        $payload = [
            'plan_id' => $plan->plan_id,
            'module_id' => $module2->module_id,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/plan-modules/'.$planModule->plan_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('plan_modules', [
            'plan_id' => $plan->plan_id,
            'module_id' => $module2->module_id,
        ]);
    }

    public function test_delete_removes_plan_module(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create();
        $module = Module::factory()->create();
        $planModule = PlanModule::factory()->create(['plan_id' => $plan->plan_id, 'module_id' => $module->module_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/plan-modules/'.$planModule->plan_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('plan_modules', [
            'plan_id' => $plan->plan_id,
            'module_id' => $module->module_id,
        ]);
    }

    public function test_show_returns_plan_module(): void
    {
        $ctx = $this->bootTenant();
        $plan = Plan::factory()->create();
        $module = Module::factory()->create();
        $planModule = PlanModule::factory()->create(['plan_id' => $plan->plan_id, 'module_id' => $module->module_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/plan-modules/'.$planModule->plan_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.plan_id', $plan->plan_id);
        $res->assertJsonPath('data.module_id', $module->module_id);
    }
}
