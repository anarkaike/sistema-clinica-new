<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServicePackageItemScopesTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        return compact('mv', 'plan', 'business', 'businessUnit', 'service', 'package');
    }

    public function test_for_business_scope_filters_correctly(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $service2 = Service::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package2->service_package_id,
            'service_id' => $service2->service_id,
        ]);

        $results = ServicePackageItem::forBusiness($ctx['business']->business_id)->get();

        $this->assertTrue($results->contains('service_package_item_id', $item1->service_package_item_id));
        $this->assertFalse($results->contains('service_package_item_id', $item2->service_package_item_id));
    }

    public function test_for_business_scope_with_nonexistent_business_id(): void
    {
        $ctx = $this->bootTenant();
        ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $results = ServicePackageItem::forBusiness(99999)->get();

        $this->assertCount(0, $results);
    }

    public function test_changed_since_scope_filters_by_date(): void
    {
        $ctx = $this->bootTenant();
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'updated_at' => Carbon::now()->subHour(),
        ]);

        sleep(1);
        $since = Carbon::now();
        sleep(1);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $results = ServicePackageItem::changedSince($since)->get();

        $this->assertFalse($results->contains('service_package_item_id', $item1->service_package_item_id));
        $this->assertTrue($results->contains('service_package_item_id', $item2->service_package_item_id));
    }

    public function test_exclude_ids_scope_excludes_correct_items(): void
    {
        $ctx = $this->bootTenant();
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);
        $item3 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $results = ServicePackageItem::excludeIds([$item1->service_package_item_id, $item2->service_package_item_id])->get();

        $this->assertFalse($results->contains('service_package_item_id', $item1->service_package_item_id));
        $this->assertFalse($results->contains('service_package_item_id', $item2->service_package_item_id));
        $this->assertTrue($results->contains('service_package_item_id', $item3->service_package_item_id));
    }

    public function test_only_deleted_scope_returns_only_deleted_items(): void
    {
        $ctx = $this->bootTenant();
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $item2->delete();

        $results = ServicePackageItem::onlyDeleted()->get();

        $this->assertFalse($results->contains('service_package_item_id', $item1->service_package_item_id));
        $this->assertTrue($results->contains('service_package_item_id', $item2->service_package_item_id));
    }

    public function test_scopes_can_be_combined(): void
    {
        $ctx = $this->bootTenant();
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'updated_at' => Carbon::now()->subHour(),
        ]);

        sleep(1);
        $since = Carbon::now();
        sleep(1);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
        ]);

        $results = ServicePackageItem::forBusiness($ctx['business']->business_id)
            ->changedSince($since)
            ->excludeIds([$item1->service_package_item_id])
            ->get();

        $this->assertFalse($results->contains('service_package_item_id', $item1->service_package_item_id));
        $this->assertTrue($results->contains('service_package_item_id', $item2->service_package_item_id));
    }
}





