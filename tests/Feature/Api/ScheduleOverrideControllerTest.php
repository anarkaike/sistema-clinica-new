<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ScheduleOverride;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ScheduleOverrideControllerTest extends TestCase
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
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $override1 = ScheduleOverride::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $professional2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional2->id, 'business_id' => $business2->business_id, 'role_id' => $ctx['role']->role_id]);
        $override2 = ScheduleOverride::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_id' => $professional2->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/schedule-overrides?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_schedule_override(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'start_time' => now()->addDay()->toIso8601String(),
            'end_time' => now()->addDay()->addHours(2)->toIso8601String(),
            'reason' => 'Férias',
            'notes' => 'Profissional em férias',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/schedule-overrides', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('schedule_overrides', [
            'business_id' => $ctx['business']->business_id,
            'user_id' => $professional->id,
            'reason' => 'Férias',
        ]);
    }

    public function test_update_modifies_schedule_override(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $override = ScheduleOverride::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'reason' => 'Férias',
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'start_time' => now()->addDays(2)->toIso8601String(),
            'end_time' => now()->addDays(2)->addHours(3)->toIso8601String(),
            'reason' => 'Atendimento médico',
            'notes' => 'Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/schedule-overrides/'.$override->schedule_override_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('schedule_overrides', [
            'schedule_override_id' => $override->schedule_override_id,
            'reason' => 'Atendimento médico',
            'notes' => 'Atualizado',
        ]);
    }

    public function test_delete_removes_schedule_override(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $override = ScheduleOverride::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/schedule-overrides/'.$override->schedule_override_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('schedule_overrides', [
            'schedule_override_id' => $override->schedule_override_id,
        ]);
    }

    public function test_show_returns_schedule_override(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $override = ScheduleOverride::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'reason' => 'Férias',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/schedule-overrides/'.$override->schedule_override_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.schedule_override_id', $override->schedule_override_id);
        $res->assertJsonPath('data.reason', 'Férias');
    }
}
