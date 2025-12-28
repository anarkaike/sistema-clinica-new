<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class UsersSyncTest extends TestCase
{
    use RefreshDatabase;

    public function test_sync_returns_changed_and_deleted_users()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);

        $u1 = User::factory()->create(['updated_at' => Carbon::now()->subMinutes(5)]);
        $u2 = User::factory()->create(['updated_at' => Carbon::now()->subMinutes(1)]);
        $u3 = User::factory()->create();

        $role = \App\Models\Role::factory()->create();
        Membership::factory()->create(['user_id' => $u1->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $u2->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $u3->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $u3->delete();
        $u3->deleted_at = Carbon::now()->subMinutes(2);
        $u3->save();

        $this->get('/api/ping')->assertStatus(200);

        $this->actingAs($u1);
        $response = $this->getJson('/api/users/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since).'&exclude_ids[]='.$u1->id);

        $response->assertStatus(200);

        $payload = $response->json();

        $changedIds = collect($payload['changed'])->pluck('id')->all();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        $this->assertContains($u2->id, $changedIds);
        $this->assertNotContains($u1->id, $changedIds);
        $this->assertNotContains($u3->id, $changedIds);

        $this->assertContains($u3->id, $deletedIds);
        $this->assertNotContains($u1->id, $deletedIds);
        $this->assertNotContains($u2->id, $deletedIds);

        $this->assertArrayHasKey('serverTime', $payload);
    }
}
