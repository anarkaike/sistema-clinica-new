<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class UsersSyncEdgeTest extends TestCase
{
    use RefreshDatabase;

    public function test_only_deleted_since_filters_correctly()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $role = \App\Models\Role::factory()->create();
        $uA = User::factory()->create();
        $uB = User::factory()->create();
        Membership::factory()->create(['user_id' => $uA->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $uB->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $since = Carbon::now()->subMinutes(5);

        $uA->delete();
        $uA->deleted_at = Carbon::now()->subMinutes(10);
        $uA->save();

        $uB->delete();
        $uB->deleted_at = Carbon::now()->subMinutes(2);
        $uB->save();

        $actor = User::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        $this->actingAs($actor);

        $resp = $this->getJson('/api/users/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since->format('Y-m-d H:i:s')));
        $resp->assertStatus(200);
        $deletedIds = collect($resp->json('deleted'))->pluck('id')->all();
        $this->assertContains($uB->id, $deletedIds);
        $this->assertNotContains($uA->id, $deletedIds);
    }
}
