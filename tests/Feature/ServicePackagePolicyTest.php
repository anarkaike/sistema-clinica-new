<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServicePackage;
use App\Models\User;
use App\Policies\ServicePackagePolicy;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackagePolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role');
    }

    public function test_view_any_allows_all_users(): void
    {
        $ctx = $this->bootTenant();
        $policy = new ServicePackagePolicy;

        $result = $policy->viewAny($ctx['user']);

        $this->assertTrue($result);
    }

    public function test_view_allows_user_with_membership(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->view($ctx['user'], $package);

        $this->assertTrue($result);
    }

    public function test_view_denies_user_without_membership(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->view($ctx['user'], $package);

        $this->assertFalse($result);
    }

    public function test_create_allows_user_with_membership(): void
    {
        $ctx = $this->bootTenant();

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->create($ctx['user']);

        $this->assertTrue($result);
    }

    public function test_create_denies_user_without_membership(): void
    {
        $ctx = $this->bootTenant();
        $user2 = User::factory()->create();

        $this->actingAs($user2);
        request()->setUserResolver(fn () => $user2);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->create($user2);

        $this->assertFalse($result);
    }

    public function test_update_allows_user_with_membership(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->update($ctx['user'], $package);

        $this->assertTrue($result);
    }

    public function test_update_denies_user_without_membership(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->update($ctx['user'], $package);

        $this->assertFalse($result);
    }

    public function test_delete_allows_user_with_membership(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->delete($ctx['user'], $package);

        $this->assertTrue($result);
    }

    public function test_delete_denies_user_without_membership(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $this->actingAs($ctx['user']);
        request()->headers->set('X-Business-Id', (string) $ctx['business']->business_id);

        $policy = new ServicePackagePolicy;
        $result = $policy->delete($ctx['user'], $package);

        $this->assertFalse($result);
    }
}
