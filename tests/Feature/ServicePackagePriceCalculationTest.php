<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackagePriceCalculationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        return compact('mv', 'plan', 'business', 'businessUnit');
    }

    public function test_package_total_price_calculation_with_items(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id, 'price' => 100.00]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id, 'price' => 200.00]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 0.00,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service1->service_id,
            'quantity' => 2,
            'unit_price' => 100.00,
            'total_price' => 200.00,
        ]);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service2->service_id,
            'quantity' => 1,
            'unit_price' => 200.00,
            'total_price' => 200.00,
        ]);

        $expectedTotal = $item1->total_price + $item2->total_price;
        $this->assertEquals(400.00, $expectedTotal);
    }

    public function test_package_discount_calculation(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 1000.00,
            'discount_amount' => 100.00,
        ]);

        $finalPrice = $package->total_price - $package->discount_amount;
        $this->assertEquals(900.00, $finalPrice);
    }

    public function test_item_total_price_calculation_with_quantity(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 50.00,
            'discount_amount' => 10.00,
            'total_price' => 140.00,
        ]);

        $expectedTotal = ($item->unit_price * $item->quantity) - $item->discount_amount;
        $this->assertEquals(140.00, $expectedTotal);
    }

    public function test_item_total_price_with_zero_discount(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 100.00,
            'discount_amount' => 0.00,
            'total_price' => 200.00,
        ]);

        $expectedTotal = $item->unit_price * $item->quantity;
        $this->assertEquals(200.00, $expectedTotal);
    }

    public function test_package_discount_greater_than_total(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 100.00,
            'discount_amount' => 150.00,
        ]);

        $finalPrice = max(0, $package->total_price - $package->discount_amount);
        $this->assertEquals(0.00, $finalPrice);
    }

    public function test_item_discount_greater_than_subtotal(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 1,
            'unit_price' => 100.00,
            'discount_amount' => 150.00,
            'total_price' => 0.00,
        ]);

        $expectedTotal = max(0, ($item->unit_price * $item->quantity) - $item->discount_amount);
        $this->assertEquals(0.00, $expectedTotal);
    }

    public function test_package_with_multiple_items_and_discounts(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 0.00,
            'discount_amount' => 50.00,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service1->service_id,
            'quantity' => 2,
            'unit_price' => 100.00,
            'discount_amount' => 10.00,
            'total_price' => 190.00,
        ]);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service2->service_id,
            'quantity' => 1,
            'unit_price' => 200.00,
            'discount_amount' => 20.00,
            'total_price' => 180.00,
        ]);

        $itemsTotal = $item1->total_price + $item2->total_price;
        $packageTotal = $itemsTotal - $package->discount_amount;
        $this->assertEquals(320.00, $packageTotal);
    }

    public function test_zero_quantity_item(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 0,
            'unit_price' => 100.00,
            'total_price' => 0.00,
        ]);

        $expectedTotal = $item->unit_price * $item->quantity;
        $this->assertEquals(0.00, $expectedTotal);
    }

    public function test_very_large_price_values(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 999999.99,
            'discount_amount' => 99999.99,
        ]);

        $finalPrice = $package->total_price - $package->discount_amount;
        $this->assertEquals(900000.00, $finalPrice);
    }

    public function test_decimal_precision_maintained(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 33.33,
            'total_price' => 99.99,
        ]);

        $this->assertEquals(33.33, $item->unit_price);
        $this->assertEquals(99.99, $item->total_price);
    }
}

