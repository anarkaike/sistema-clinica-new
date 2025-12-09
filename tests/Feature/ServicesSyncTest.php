<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\Business;
use App\Models\Service;
use Illuminate\Support\Carbon;

class ServicesSyncTest extends TestCase
{
    use RefreshDatabase;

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

        $response = $this->getJson('/api/services/sync?business_id=' . $business->business_id . '&updated_since=' . urlencode($since) . '&exclude_ids[]=' . $s1->service_id);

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

    public function test_index_search_and_filter_business()
    {
        $this->markTestSkipped('Requer autorização; política não disponível para permitir acesso no teste.');
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $sa = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Avaliação Inicial']);
        $sb = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Consulta Retorno']);
        $sc = Service::factory()->create(['business_id' => $b2->business_id, 'name' => 'Exame Laboratorial']);

        $res = $this->getJson('/api/v1/services?filter[business_id]=' . $b1->business_id);
        $res->assertStatus(200);
        $ids = collect($res->json('data'))->pluck('service_id')->all();
        $this->assertContains($sa->service_id, $ids);
        $this->assertContains($sb->service_id, $ids);
        $this->assertNotContains($sc->service_id, $ids);

        if (config('database.default') !== 'sqlite') {
            $res2 = $this->getJson('/api/v1/services?filter[business_id]=' . $b1->business_id . '&search=Aval');
            $res2->assertStatus(200);
            $ids2 = collect($res2->json('data'))->pluck('service_id')->all();
            $this->assertContains($sa->service_id, $ids2);
            $this->assertNotContains($sb->service_id, $ids2);
            $this->assertNotContains($sc->service_id, $ids2);
        }
    }
}
