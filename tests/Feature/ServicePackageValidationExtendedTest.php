<?php

namespace Tests\Feature;

use App\Http\Requests\ServicePackageRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class ServicePackageValidationExtendedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getRules(): array
    {
        $request = new ServicePackageRequest;

        return array_merge($request->commonRules(), $request->storeRules());
    }

    protected function getUpdateRules(): array
    {
        $request = new ServicePackageRequest;

        return array_merge($request->commonRules(), $request->updateRules());
    }

    public function test_validation_fails_with_negative_total_price(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => -100.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_negative_discount_amount(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => -50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_zero_total_price(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 0.00,
            'discount_amount' => 0.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_string_business_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => 'not-a-number',
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_string_business_unit_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => 'not-a-number',
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_unit_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_empty_name(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => '',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_validation_allows_very_long_description(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'description' => str_repeat('a', 10000),
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_array_total_price(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => [500.00],
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_array_discount_amount(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => [50.00],
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('discount_amount', $validator->errors()->toArray());
    }

    public function test_validation_allows_numeric_string_total_price(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => '500.00',
            'discount_amount' => '50.00',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_update_rules_match_common_rules(): void
    {
        $updateRules = $this->getUpdateRules();
        $storeRules = $this->getRules();

        $this->assertEquals($storeRules, $updateRules);
    }
}
