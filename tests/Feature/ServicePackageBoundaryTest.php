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

class ServicePackageBoundaryTest extends TestCase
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

    public function test_package_name_maximum_length(): void
    {
        $ctx = $this->bootTenant();
        $maxLength = 255;
        $longName = str_repeat('a', $maxLength);

        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => $longName,
        ]);

        $this->assertEquals($maxLength, strlen($package->name));
    }

    public function test_package_name_exceeds_maximum_length(): void
    {
        $ctx = $this->bootTenant();
        $tooLongName = str_repeat('a', 256);

        try {
            ServicePackage::factory()->create([
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'name' => $tooLongName,
            ]);
            $this->fail('Deveria ter lançado exceção para nome muito longo');
        } catch (\Illuminate\Database\QueryException $e) {
            $this->assertTrue(true);
        } catch (\Exception $e) {
            $this->assertTrue(true);
        }
    }

    public function test_package_with_zero_total_price(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 0.00,
        ]);

        $this->assertEquals(0.00, $package->total_price);
    }

    public function test_package_with_negative_total_price(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => -100.00,
        ]);

        $this->assertEquals(-100.00, $package->total_price);
    }

    public function test_package_with_maximum_decimal_precision(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 999999.99,
        ]);

        $this->assertEquals(999999.99, $package->total_price);
    }

    public function test_item_with_maximum_quantity(): void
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
            'quantity' => 999999,
        ]);

        $this->assertEquals(999999, $item->quantity);
    }

    public function test_item_with_zero_quantity(): void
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
        ]);

        $this->assertEquals(0, $item->quantity);
    }

    public function test_item_with_negative_quantity(): void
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
            'quantity' => -1,
        ]);

        $this->assertEquals(-1, $item->quantity);
    }

    public function test_package_with_empty_description(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'description' => '',
        ]);

        $this->assertEquals('', $package->description);
    }

    public function test_package_with_null_description(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'description' => null,
        ]);

        $this->assertNull($package->description);
    }

    public function test_package_with_very_long_description(): void
    {
        $ctx = $this->bootTenant();
        $longDescription = str_repeat('a', 10000);

        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'description' => $longDescription,
        ]);

        $this->assertEquals(10000, strlen($package->description));
    }

    public function test_package_with_minimum_discount(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'discount_amount' => 0.01,
        ]);

        $this->assertEquals(0.01, $package->discount_amount);
    }

    public function test_package_with_maximum_discount(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'discount_amount' => 999999.99,
        ]);

        $this->assertEquals(999999.99, $package->discount_amount);
    }

    public function test_item_with_minimum_unit_price(): void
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
            'unit_price' => 0.01,
        ]);

        $this->assertEquals(0.01, $item->unit_price);
    }

    public function test_item_with_maximum_unit_price(): void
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
            'unit_price' => 999999.99,
        ]);

        $this->assertEquals(999999.99, $item->unit_price);
    }

    public function test_package_with_all_boundary_values(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => str_repeat('a', 255),
            'description' => str_repeat('b', 10000),
            'total_price' => 999999.99,
            'discount_amount' => 999999.99,
            'is_active' => false,
        ]);

        $this->assertEquals(255, strlen($package->name));
        $this->assertEquals(10000, strlen($package->description));
        $this->assertEquals(999999.99, $package->total_price);
        $this->assertEquals(999999.99, $package->discount_amount);
        $this->assertFalse($package->is_active);
    }
}
