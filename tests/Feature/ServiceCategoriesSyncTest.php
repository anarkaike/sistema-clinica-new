<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServiceCategory;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServiceCategoriesSyncTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create(['key' => 'test-'.uniqid()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role');
    }

    public function test_sync_returns_categories_updated_since_date(): void
    {
        $ctx = $this->bootTenant();
        $business = $ctx['business'];

        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(5),
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);
        $category3 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(10),
        ]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since));

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();

        $this->assertContains($category2->service_categorie_id, $changedIds);
        $this->assertNotContains($category1->service_categorie_id, $changedIds);
        $this->assertNotContains($category3->service_categorie_id, $changedIds);
    }

    public function test_sync_excludes_specified_ids(): void
    {
        $ctx = $this->bootTenant();
        $business = $ctx['business'];

        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id.'&exclude_ids[]='.$category1->service_categorie_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();

        $this->assertNotContains($category1->service_categorie_id, $changedIds);
        $this->assertContains($category2->service_categorie_id, $changedIds);
    }

    public function test_sync_includes_deleted_at(): void
    {
        $ctx = $this->bootTenant();
        $business = $ctx['business'];

        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(5),
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $category2->delete();
        $category2->deleted_at = Carbon::now()->subMinutes(2);
        $category2->save();

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since).'&exclude_ids[]='.$category1->service_categorie_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        $this->assertContains($category2->service_categorie_id, $deletedIds);
        $this->assertNotContains($category1->service_categorie_id, $deletedIds);
    }

    public function test_sync_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $business1 = $ctx['business'];
        $mv2 = MarketVertical::factory()->create(['key' => 'test-'.uniqid()]);
        $plan = Plan::factory()->create();
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv2->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);

        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business1->business_id,
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business2->business_id,
        ]);

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business1->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business1->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();

        $this->assertContains($category1->service_categorie_id, $changedIds);
        $this->assertNotContains($category2->service_categorie_id, $changedIds);
    }

    public function test_sync_handles_empty_results(): void
    {
        $ctx = $this->bootTenant();
        $business = $ctx['business'];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id);

        $response->assertStatus(200);
        $payload = $response->json();

        $this->assertArrayHasKey('changed', $payload);
        $this->assertArrayHasKey('deleted', $payload);
        $this->assertArrayHasKey('serverTime', $payload);

        $changed = $payload['changed']['data'] ?? $payload['changed'];
        $this->assertEmpty($changed);
        $this->assertEmpty($payload['deleted']);
    }

    public function test_sync_returns_changed_and_deleted_categories(): void
    {
        $ctx = $this->bootTenant();
        $business = $ctx['business'];

        $category1 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(5),
        ]);
        $category2 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);
        $category3 = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $category3->delete();
        $category3->deleted_at = Carbon::now()->subMinutes(2);
        $category3->save();

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$business->business_id.'&updated_since='.urlencode($since).'&exclude_ids[]='.$category1->service_categorie_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed']['data'] ?? $payload['changed'])->pluck('id')->all();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        $this->assertContains($category2->service_categorie_id, $changedIds);
        $this->assertNotContains($category1->service_categorie_id, $changedIds);
        $this->assertNotContains($category3->service_categorie_id, $changedIds);

        $this->assertContains($category3->service_categorie_id, $deletedIds);
        $this->assertArrayHasKey('serverTime', $payload);
    }
}
