<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Service;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServicesSyncTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_sync_returns_changed_and_deleted_services()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $s1 = Service::factory()->create(['business_id' => $business->business_id, 'updated_at' => Carbon::now()->subMinutes(5)]);
        $s2 = Service::factory()->create(['business_id' => $business->business_id, 'updated_at' => Carbon::now()->subMinutes(1)]);
        $s3 = Service::factory()->create(['business_id' => $business->business_id]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $s3->delete();
        $s3->deleted_at = Carbon::now()->subMinutes(2);
        $s3->save();

        $response = $this->getJson('/api/services/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since).'&exclude_ids[]='.$s1->service_id);

        $response->assertStatus(200);

        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        $this->assertContains($s2->service_id, $changedIds);
        $this->assertNotContains($s1->service_id, $changedIds);
        $this->assertNotContains($s3->service_id, $changedIds);

        $this->assertContains($s3->service_id, $deletedIds);
        $this->assertArrayHasKey('serverTime', $payload);
    }


}
