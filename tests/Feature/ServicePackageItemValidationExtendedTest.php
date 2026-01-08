<?php

namespace Tests\Feature;

use App\Http\Requests\ServicePackageItemRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class ServicePackageItemValidationExtendedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getStoreRules(): array
    {
        $request = new ServicePackageItemRequest;

        return array_merge($request->commonRules(), $request->storeRules());
    }

    protected function getUpdateRules(): array
    {
        $request = new ServicePackageItemRequest;

        return array_merge($request->commonRules(), $request->updateRules());
    }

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

    public function test_validation_accepts_minimum_quantity(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 1,
            'unit_price' => 50.00,
            'total_price' => 50.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_large_quantity(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 999999,
            'unit_price' => 0.01,
            'total_price' => 9999.99,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_minimum_unit_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 1,
            'unit_price' => 0.01,
            'total_price' => 0.01,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_decimal_prices(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 99.99,
            'discount_amount' => 10.50,
            'total_price' => 189.48,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_precision_to_two_decimals(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 1,
            'unit_price' => 100.123,
            'total_price' => 100.123,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_when_discount_exceeds_total_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'discount_amount' => 150.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
    }

    public function test_update_rules_match_store_rules(): void
    {
        $storeRules = $this->getStoreRules();
        $updateRules = $this->getUpdateRules();

        $this->assertEquals($storeRules, $updateRules);
    }

    public function test_validation_accepts_very_large_prices(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 1,
            'unit_price' => 999999.99,
            'total_price' => 999999.99,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_handles_string_numeric_values(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getStoreRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => '2',
            'unit_price' => '50.00',
            'total_price' => '100.00',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }
}




