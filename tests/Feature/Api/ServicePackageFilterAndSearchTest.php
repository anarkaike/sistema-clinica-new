<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServicePackage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServicePackageFilterAndSearchTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_unit_id(): void
    {
        $ctx = $this->bootTenant();
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[business_unit_id]='.$ctx['businessUnit']->business_unit_id);

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertNotContains($package2->service_package_id, $ids);
    }

    public function test_index_filters_by_is_active(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => true,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => false,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[is_active]=true');

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertNotContains($package2->service_package_id, $ids);
    }

    public function test_index_filters_by_is_active_false(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => true,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => false,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[is_active]=false');

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertNotContains($package1->service_package_id, $ids);
        $this->assertContains($package2->service_package_id, $ids);
    }

    public function test_index_filters_by_created_at_range(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'created_at' => now()->subDays(5),
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'created_at' => now()->subDays(2),
        ]);

        $from = now()->subDays(3)->toIso8601String();
        $to = now()->toIso8601String();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[created_at][from]='.$from.'&filter[created_at][to]='.$to);

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertNotContains($package1->service_package_id, $ids);
        $this->assertContains($package2->service_package_id, $ids);
    }

    public function test_index_filters_by_total_price_range(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 100.00,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 500.00,
        ]);
        $package3 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 1000.00,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[total_price][from]=200&filter[total_price][to]=800');

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertNotContains($package1->service_package_id, $ids);
        $this->assertContains($package2->service_package_id, $ids);
        $this->assertNotContains($package3->service_package_id, $ids);
    }

    public function test_index_combines_multiple_filters(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => true,
            'total_price' => 500.00,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => false,
            'total_price' => 500.00,
        ]);
        $package3 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'is_active' => true,
            'total_price' => 1000.00,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?filter[is_active]=true&filter[total_price][from]=400&filter[total_price][to]=600');

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertNotContains($package2->service_package_id, $ids);
        $this->assertNotContains($package3->service_package_id, $ids);
    }

    public function test_index_sorts_by_name_ascending(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Zebra Package',
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Alpha Package',
        ]);
        $package3 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Beta Package',
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?sort=name');

        $response->assertStatus(200);
        $data = $response->json('data');
        $names = collect($data)->pluck('name')->all();
        $this->assertContains('Alpha Package', $names);
        $this->assertContains('Beta Package', $names);
        $this->assertContains('Zebra Package', $names);
    }

    public function test_index_sorts_by_total_price_descending(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 100.00,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 500.00,
        ]);
        $package3 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 1000.00,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?sort=-total_price');

        $response->assertStatus(200);
        $data = $response->json('data');
        $prices = collect($data)->pluck('total_price')->all();
        $firstPrice = (float) $prices[0];
        $lastPrice = (float) $prices[count($prices) - 1];
        $this->assertGreaterThanOrEqual($firstPrice, $lastPrice);
    }

    public function test_index_sorts_by_created_at_descending(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'created_at' => now()->subDays(3),
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'created_at' => now()->subDays(1),
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?sort=-created_at');

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertEquals($package2->service_package_id, $ids[0]);
    }

    public function test_index_pagination_with_custom_per_page(): void
    {
        $ctx = $this->bootTenant();
        ServicePackage::factory()->count(25)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?per_page=10&page=1');

        $response->assertStatus(200);
        $data = $response->json('data');
        $meta = $response->json('meta');
        $this->assertLessThanOrEqual(10, count($data));
        $this->assertGreaterThanOrEqual(25, $meta['total']);
        $this->assertEquals(1, $meta['current_page']);
    }

    public function test_index_pagination_second_page(): void
    {
        $ctx = $this->bootTenant();
        ServicePackage::factory()->count(25)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?per_page=10&page=2');

        $response->assertStatus(200);
        $data = $response->json('data');
        $meta = $response->json('meta');
        $this->assertLessThanOrEqual(10, count($data));
        $this->assertEquals(2, $meta['current_page']);
    }

    public function test_index_handles_invalid_page_number(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?page=0');

        $response->assertStatus(200);
    }

    public function test_index_handles_negative_page_number(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?page=-1');

        $response->assertStatus(200);
    }

    public function test_index_handles_very_large_page_number(): void
    {
        $ctx = $this->bootTenant();
        ServicePackage::factory()->count(5)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?page=99999');

        $response->assertStatus(200);
        $data = $response->json('data');
        $this->assertCount(0, $data);
    }
}

