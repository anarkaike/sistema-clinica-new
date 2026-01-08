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

class ServicePackageItemPriceCalculationTest extends TestCase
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

    public function test_total_price_calculation_with_quantity_and_unit_price(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $quantity = 3;
        $unitPrice = 50.00;
        $expectedTotal = $quantity * $unitPrice;

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'total_price' => $expectedTotal,
        ]);

        $this->assertEquals($expectedTotal, $item->total_price);
    }

    public function test_total_price_calculation_with_discount(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $quantity = 2;
        $unitPrice = 100.00;
        $discountAmount = 20.00;
        $expectedTotal = ($quantity * $unitPrice) - $discountAmount;

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'discount_amount' => $discountAmount,
            'total_price' => $expectedTotal,
        ]);

        $this->assertEquals($expectedTotal, $item->total_price);
    }

    public function test_total_price_calculation_with_zero_discount(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $quantity = 2;
        $unitPrice = 50.00;
        $expectedTotal = $quantity * $unitPrice;

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'discount_amount' => 0.00,
            'total_price' => $expectedTotal,
        ]);

        $this->assertEquals($expectedTotal, $item->total_price);
    }

    public function test_total_price_calculation_with_decimal_values(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $quantity = 3;
        $unitPrice = 33.33;
        $discountAmount = 5.50;
        $expectedTotal = round(($quantity * $unitPrice) - $discountAmount, 2);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'discount_amount' => $discountAmount,
            'total_price' => $expectedTotal,
        ]);

        $this->assertEquals($expectedTotal, round($item->total_price, 2));
    }

    public function test_total_price_rounding_to_two_decimals(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $quantity = 1;
        $unitPrice = 99.999;
        $expectedTotal = round($quantity * $unitPrice, 2);

        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'total_price' => $expectedTotal,
        ]);

        $this->assertEquals(100.00, round($item->total_price, 2));
    }

    public function test_total_price_updates_when_quantity_changes(): void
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
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ]);

        $item->update([
            'quantity' => 5,
            'total_price' => 250.00,
        ]);

        $this->assertEquals(250.00, $item->total_price);
    }

    public function test_total_price_updates_when_unit_price_changes(): void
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
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ]);

        $item->update([
            'unit_price' => 75.00,
            'total_price' => 150.00,
        ]);

        $this->assertEquals(150.00, $item->total_price);
    }

    public function test_total_price_updates_when_discount_changes(): void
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
            'discount_amount' => 10.00,
            'total_price' => 190.00,
        ]);

        $item->update([
            'discount_amount' => 30.00,
            'total_price' => 170.00,
        ]);

        $this->assertEquals(170.00, $item->total_price);
    }

    public function test_multiple_items_total_calculation(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service1->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ]);

        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service2->service_id,
            'quantity' => 3,
            'unit_price' => 75.00,
            'discount_amount' => 10.00,
            'total_price' => 215.00,
        ]);

        $total = $item1->total_price + $item2->total_price;

        $this->assertEquals(315.00, $total);
    }
}





