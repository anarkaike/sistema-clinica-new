<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UsersResourceHiddenTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_resource_does_not_expose_password()
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $biz = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::factory()->create();

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $biz->business_id, 'role_id' => $role->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        $target = User::factory()->create(['password' => bcrypt('secret')]);
        Membership::factory()->create(['user_id' => $target->id, 'business_id' => $biz->business_id, 'role_id' => $role->role_id]);

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $biz->business_id)
            ->getJson('/api/v1/users/'.$target->id);
        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertIsArray($data);
        $this->assertArrayNotHasKey('password', $data);
        $this->assertArrayNotHasKey('remember_token', $data);
    }
}
