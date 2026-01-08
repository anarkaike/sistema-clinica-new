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

class ServicePackageItemValidationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getRules(): array
    {
        $request = new ServicePackageItemRequest;

        return array_merge($request->commonRules(), $request->storeRules());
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

    public function test_validation_passes_with_valid_data(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'discount_amount' => 5.00,
            'total_price' => 95.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_without_required_fields(): void
    {
        $rules = $this->getRules();
        $data = [];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('service_package_id', $validator->errors()->toArray());
        $this->assertArrayHasKey('service_id', $validator->errors()->toArray());
        $this->assertArrayHasKey('quantity', $validator->errors()->toArray());
        $this->assertArrayHasKey('unit_price', $validator->errors()->toArray());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_service_package_id(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => 99999,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('service_package_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_service_id(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => 99999,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('service_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_quantity(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 'invalid',
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('quantity', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_negative_quantity(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => -1,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('quantity', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_zero_quantity(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 0,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('quantity', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_unit_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 'invalid',
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('unit_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_negative_unit_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => -10.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('unit_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_total_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 'invalid',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_negative_total_price(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => -100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
    }

    public function test_validation_allows_null_discount_amount(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'discount_amount' => null,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_negative_discount_amount(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'discount_amount' => -5.00,
            'total_price' => 100.00,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('discount_amount', $validator->errors()->toArray());
    }

    public function test_validation_allows_optional_created_by(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
            'created_by' => null,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_invalid_created_by(): void
    {
        $ctx = $this->bootTenant();

        $rules = $this->getRules();
        $data = [
            'service_package_id' => $ctx['package']->service_package_id,
            'service_id' => $ctx['service']->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
            'created_by' => 'invalid',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('created_by', $validator->errors()->toArray());
    }
}




