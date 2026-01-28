<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserWorkSchedule;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserWorkScheduleControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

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
            'business_unit_id' => $businessUnit->business_unit_id
        ]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_can_list_work_schedules_for_user(): void
    {
        $ctx = $this->bootTenant();
        
        UserWorkSchedule::factory()->create([
            'user_id' => $ctx['user']->id,
            'business_id' => $ctx['business']->business_id,
            'day_of_week' => 1,
            'start_time' => '08:00',
            'end_time' => '12:00'
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson("/api/v1/users/{$ctx['user']->id}/work-schedules");

        $response->assertStatus(200)
            ->assertJsonCount(1);
    }

    public function test_can_save_work_schedules_for_user(): void
    {
        $ctx = $this->bootTenant();
        
        $payload = [
            'schedules' => [
                [
                    'day_of_week' => 1,
                    'period_type' => 'period_1',
                    'start_time' => '08:00',
                    'end_time' => '12:00'
                ],
                [
                    'day_of_week' => 1,
                    'period_type' => 'period_2',
                    'start_time' => '13:00',
                    'end_time' => '17:00'
                ]
            ]
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson("/api/v1/users/{$ctx['user']->id}/work-schedules", $payload);

        $response->assertStatus(201);
        $this->assertEquals(2, UserWorkSchedule::where('user_id', $ctx['user']->id)->count());
    }

    public function test_fails_to_save_with_invalid_time_format(): void
    {
        $ctx = $this->bootTenant();
        
        $payload = [
            'schedules' => [
                [
                    'day_of_week' => 1,
                    'period_type' => 'period_1',
                    'start_time' => '8:00 AM', // Invalid format
                    'end_time' => '12:00'
                ]
            ]
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson("/api/v1/users/{$ctx['user']->id}/work-schedules", $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['schedules.0.start_time']);
    }
}
