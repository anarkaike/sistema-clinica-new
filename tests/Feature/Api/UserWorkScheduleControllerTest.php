<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserWorkSchedule;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserWorkScheduleControllerTest extends TestCase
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
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'status' => 'active'
        ]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $schedule1 = UserWorkSchedule::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $schedule2 = UserWorkSchedule::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/user-work-schedules?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_user_work_schedule(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
            'period_type' => 'work',
            'start_time' => '09:00',
            'end_time' => '18:00',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/user-work-schedules', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('user_work_schedules', [
            'business_id' => $ctx['business']->business_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
            'period_type' => 'work',
        ]);
    }

    public function test_update_modifies_user_work_schedule(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $schedule = UserWorkSchedule::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
            'start_time' => '09:00',
            'end_time' => '18:00',
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
            'period_type' => 'work',
            'start_time' => '08:00',
            'end_time' => '17:00',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/user-work-schedules/'.$schedule->user_work_schedule_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('user_work_schedules', [
            'user_work_schedule_id' => $schedule->user_work_schedule_id,
            'start_time' => '08:00',
            'end_time' => '17:00',
        ]);
    }

    public function test_delete_removes_user_work_schedule(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $schedule = UserWorkSchedule::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/user-work-schedules/'.$schedule->user_work_schedule_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('user_work_schedules', [
            'user_work_schedule_id' => $schedule->user_work_schedule_id,
        ]);
    }

    public function test_show_returns_user_work_schedule(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $schedule = UserWorkSchedule::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'day_of_week' => 1,
        ]);

        // Debug info
        dump([
            'user_id' => $ctx['user']->id,
            'business_id' => $ctx['business']->business_id,
            'has_membership' => $ctx['user']->memberships()->where('business_id', $ctx['business']->business_id)->exists(),
            'schedule_business_id' => $schedule->business_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/user-work-schedules/'.$schedule->user_work_schedule_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.user_work_schedule_id', $schedule->user_work_schedule_id);
        $res->assertJsonPath('data.day_of_week', 1);
    }
}
