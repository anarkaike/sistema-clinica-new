<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\Business;
use App\Models\Plan;
use App\Models\MarketVertical;
use App\Models\User;
use App\Models\Membership;
use App\Models\Role;
use Laravel\Sanctum\Sanctum;

class UsersAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_routes_require_authentication()
    {
        $res = $this->getJson('/api/v1/users');
        $res->assertStatus(401);
    }

    public function test_users_index_authenticated_with_tenant_scope()
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $biz = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::factory()->create();

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $biz->business_id, 'role_id' => $role->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        $u1 = User::factory()->create(['name' => 'Ana']);
        Membership::factory()->create(['user_id' => $u1->id, 'business_id' => $biz->business_id, 'role_id' => $role->role_id]);

        $u2 = User::factory()->create(['name' => 'Bruno']);
        $biz2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        Membership::factory()->create(['user_id' => $u2->id, 'business_id' => $biz2->business_id, 'role_id' => $role->role_id]);

        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/users?X-Business-Id='.$biz->business_id);
        $res->assertStatus(200);
        $ids = collect($res->json('data'))->pluck('id')->all();
        $this->assertContains($u1->id, $ids);
        $this->assertNotContains($u2->id, $ids);
    }
}
