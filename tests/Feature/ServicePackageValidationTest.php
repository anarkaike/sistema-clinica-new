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

class ServicePackageValidationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getRules(): array
    {
        $request = new ServicePackageRequest;

        return array_merge($request->commonRules(), $request->storeRules());
    }

    public function test_validation_passes_with_valid_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Premium',
            'description' => 'Descrição do pacote',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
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
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
        $this->assertArrayHasKey('business_unit_id', $validator->errors()->toArray());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
        $this->assertArrayHasKey('discount_amount', $validator->errors()->toArray());
        $this->assertArrayHasKey('is_active', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_business_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => 99999,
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

    public function test_validation_fails_with_invalid_business_unit_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => 99999,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_unit_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_name_too_long(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => str_repeat('a', 256),
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_total_price(): void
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
            'total_price' => 'invalid',
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('total_price', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_is_active(): void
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
            'discount_amount' => 50.00,
            'is_active' => 'invalid',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('is_active', $validator->errors()->toArray());
    }

    public function test_validation_allows_null_description(): void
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
            'description' => null,
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }
}
