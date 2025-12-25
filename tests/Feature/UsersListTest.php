<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UsersListTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_index_filters_by_business_and_search()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $u1 = User::factory()->create(['name' => 'Ana Clara']);
        $u2 = User::factory()->create(['name' => 'Bruno Souza']);
        $u3 = User::factory()->create(['name' => 'Carlos Silva']);

        $role = \App\Models\Role::factory()->create();
        Membership::factory()->create(['user_id' => $u1->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $u2->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $u3->id, 'business_id' => $b2->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        // filtro por business_id
        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $actor->createToken('api')->plainTextToken;
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/users?business_id='.$b1->business_id);
        $res->assertStatus(200);
        $ids = collect($res->json('data'))->pluck('id')->all();
        $this->assertContains($u1->id, $ids);
        $this->assertContains($u2->id, $ids);
        $this->assertNotContains($u3->id, $ids);

        // filtro por business_id + search (somente se driver suportar ILIKE)
        if (config('database.default') !== 'sqlite') {
            $res2 = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/users?business_id='.$b1->business_id.'&search=Ana');
            $res2->assertStatus(200);
            $ids2 = collect($res2->json('data'))->pluck('id')->all();
            $this->assertContains($u1->id, $ids2);
            $this->assertNotContains($u2->id, $ids2);
            $this->assertNotContains($u3->id, $ids2);
        }
    }
}
