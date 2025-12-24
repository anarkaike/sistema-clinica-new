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
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServicePackageSyncDetailedTest extends TestCase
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

    public function test_sync_returns_only_changed_packages_after_since(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        sleep(1);
        $since = Carbon::now();
        sleep(1);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package2->service_package_id, $ids);
    }

    public function test_sync_returns_deleted_packages_after_since(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $since = Carbon::now();
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $package2->delete();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $deleted = $response->json('deleted');
        $ids = collect($deleted)->pluck('id')->all();
        $this->assertContains($package2->service_package_id, $ids);
        $this->assertNotContains($package1->service_package_id, $ids);
    }

    public function test_sync_returns_all_packages_when_no_since(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertContains($package2->service_package_id, $ids);
    }

    public function test_sync_returns_server_time(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $this->assertArrayHasKey('serverTime', $response->json());
        $this->assertIsString($response->json('serverTime'));
    }

    public function test_sync_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertNotContains($package2->service_package_id, $ids);
    }

    public function test_sync_handles_updated_packages(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Nome Original',
        ]);
        $since = Carbon::now();
        $package->update(['name' => 'Nome Atualizado']);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package->service_package_id, $ids);
    }
}
