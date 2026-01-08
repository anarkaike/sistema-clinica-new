<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UsersListTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

        // filtro por business_id + search (somente se driver suportar ILIKE ou se for mysql/postgres padrao)
        if (config('database.default') !== 'sqlite') {
            $res2 = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/users?business_id='.$b1->business_id.'&search=Ana');
            $res2->assertStatus(200);
            $ids2 = collect($res2->json('data'))->pluck('id')->all();
            $this->assertContains($u1->id, $ids2);
            $this->assertNotContains($u2->id, $ids2);
            $this->assertNotContains($u3->id, $ids2);
        }
    }

    public function test_users_index_sorting_by_name()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $u1 = User::factory()->create(['name' => 'Alice']);
        $u2 = User::factory()->create(['name' => 'Bob']);
        $u3 = User::factory()->create(['name' => 'Charlie']);

        $role = \App\Models\Role::factory()->create();
        foreach ([$u1, $u2, $u3] as $user) {
            Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        }

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        // Sort ASC
        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson("/api/v1/users?business_id={$business->business_id}&sort=name");
        
        $res->assertStatus(200);
        $data = $res->json('data');
        // Filter out actor from data to check order of our test users
        $testUserIds = [$u1->id, $u2->id, $u3->id];
        $filteredData = array_values(array_filter($data, fn($item) => in_array($item['id'], $testUserIds)));
        
        $this->assertEquals('Alice', $filteredData[0]['name']);
        $this->assertEquals('Bob', $filteredData[1]['name']);
        $this->assertEquals('Charlie', $filteredData[2]['name']);

        // Sort DESC
        $resDesc = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson("/api/v1/users?business_id={$business->business_id}&sort=-name");
        
        $resDesc->assertStatus(200);
        $dataDesc = $resDesc->json('data');
        $filteredDataDesc = array_values(array_filter($dataDesc, fn($item) => in_array($item['id'], $testUserIds)));

        $this->assertEquals('Charlie', $filteredDataDesc[0]['name']);
        $this->assertEquals('Bob', $filteredDataDesc[1]['name']);
        $this->assertEquals('Alice', $filteredDataDesc[2]['name']);
    }

    public function test_users_index_pagination()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = \App\Models\Role::factory()->create();

        // Create 15 users
        $users = User::factory()->count(15)->create();
        foreach ($users as $user) {
            Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        }

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        // Limit 5
        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson("/api/v1/users?business_id={$business->business_id}&limit=5");
        
        $res->assertStatus(200);
        $this->assertCount(5, $res->json('data'));
        $this->assertEquals(16, $res->json('meta.total')); // 15 + actor
    }

    public function test_users_index_filter_by_role_slug()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $roleAdmin = \App\Models\Role::factory()->create(['slug' => 'admin-test', 'role_name' => 'Admin Test']);
        $roleUser = \App\Models\Role::factory()->create(['slug' => 'user-test', 'role_name' => 'User Test']);

        $uAdmin = User::factory()->create();
        Membership::factory()->create(['user_id' => $uAdmin->id, 'business_id' => $business->business_id, 'role_id' => $roleAdmin->role_id]);

        $uUser = User::factory()->create();
        Membership::factory()->create(['user_id' => $uUser->id, 'business_id' => $business->business_id, 'role_id' => $roleUser->role_id]);

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $roleAdmin->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        // Filter by role_slug = user-test
        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson("/api/v1/users?business_id={$business->business_id}&role_slug=user-test");
        
        $res->assertStatus(200);
        $ids = collect($res->json('data'))->pluck('id')->all();
        $this->assertContains($uUser->id, $ids);
        $this->assertNotContains($uAdmin->id, $ids);
    }

    public function test_users_index_hides_admin_saas_from_regular_users()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        
        $roleSaas = \App\Models\Role::factory()->create(['slug' => 'admin-saas']);
        $roleRegular = \App\Models\Role::factory()->create(['slug' => 'manager']);

        $uSaas = User::factory()->create();
        Membership::factory()->create(['user_id' => $uSaas->id, 'business_id' => $business->business_id, 'role_id' => $roleSaas->role_id]);

        $uRegular = User::factory()->create();
        Membership::factory()->create(['user_id' => $uRegular->id, 'business_id' => $business->business_id, 'role_id' => $roleRegular->role_id]);

        // Actor is regular manager
        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $roleRegular->role_id]);
        $token = $actor->createToken('api')->plainTextToken;

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/v1/users?business_id='.$business->business_id);

        $res->assertStatus(200);
        $ids = collect($res->json('data'))->pluck('id')->all();
        $this->assertContains($uRegular->id, $ids);
        $this->assertNotContains($uSaas->id, $ids); // Regular user shouldn't see SAAS admin

        // Now actor is SAAS admin
        $actorSaas = User::factory()->withoutBusiness()->create();
        
        // Check if membership exists (created by observer due to leaked request context)
        $existing = Membership::where('user_id', $actorSaas->id)->where('business_id', $business->business_id)->first();
        if ($existing) {
            $existing->update(['role_id' => $roleSaas->role_id]);
        } else {
            Membership::factory()->create(['user_id' => $actorSaas->id, 'business_id' => $business->business_id, 'role_id' => $roleSaas->role_id]);
        }
        $tokenSaas = $actorSaas->createToken('api')->plainTextToken;
        
        // Use actingAs to ensure correct user authentication
        $res = $this->actingAs($actorSaas)
            ->getJson('/api/v1/users?business_id='.$business->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');

        // Filter out adminSaas himself from the list if present
        $data = array_values(array_filter($data, fn($item) => $item['id'] !== $actorSaas->id));

        // Expectation:
        // Regular user (uRegular) should be visible (same business)
        // Admin SAAS (uSaas) should be visible (same business, admin sees admin)
        
        $ids = array_column($data, 'id');
        $this->assertContains($uRegular->id, $ids, 'Admin SAAS should see regular user');
        $this->assertContains($uSaas->id, $ids, 'Admin SAAS should see other Admin SAAS');
    }
}
