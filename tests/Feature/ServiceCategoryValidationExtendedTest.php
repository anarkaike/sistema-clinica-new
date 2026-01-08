<?php

namespace Tests\Feature;

use App\Http\Requests\ServiceCategoryRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class ServiceCategoryValidationExtendedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getRules(): array
    {
        $request = new ServiceCategoryRequest;

        return array_merge($request->commonRules(), $request->storeRules());
    }

    protected function getUpdateRules(): array
    {
        $request = new ServiceCategoryRequest;

        return array_merge($request->commonRules(), $request->updateRules());
    }

    public function test_validation_fails_with_string_business_id(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => 'not-a-number',
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_string_business_unit_id(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => 'not-a-number',
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_unit_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_string_market_vertical_id(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'market_vertical_id' => 'not-a-number',
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('market_vertical_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_empty_name(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => '',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_name_exceeding_max_length(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => str_repeat('a', 256), // Excede max:255
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_color_format(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'color' => 'invalid-color-format',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('color', $validator->errors()->toArray());
    }

    public function test_validation_passes_with_valid_color_format(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'color' => '#FF5733',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_with_icon_exceeding_max_length(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'icon' => str_repeat('a', 101), // Excede max:100
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('icon', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_image_exceeding_max_length(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'image' => str_repeat('a', 501), // Excede max:500
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('image', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_non_boolean_is_active(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'is_active' => 'not-a-boolean',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('is_active', $validator->errors()->toArray());
    }

    public function test_validation_passes_with_valid_boolean_is_active(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_allows_nullable_fields(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'image' => null,
            'color' => null,
            'icon' => null,
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_update_rules_allow_optional_fields(): void
    {
        $updateRules = $this->getUpdateRules();
        
        // No update, name, image, color, icon, is_active são opcionais (sometimes)
        $this->assertArrayHasKey('name', $updateRules);
        $this->assertArrayHasKey('image', $updateRules);
        $this->assertArrayHasKey('color', $updateRules);
        $this->assertArrayHasKey('icon', $updateRules);
        $this->assertArrayHasKey('is_active', $updateRules);
        
        // Verificar que name tem 'sometimes' no update
        $nameRule = $updateRules['name'];
        $this->assertStringContainsString('sometimes', $nameRule);
    }

    public function test_validation_allows_numeric_string_business_id(): void
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getRules();
        $data = [
            'business_id' => (string) $business->business_id, // String numérica
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        // Laravel valida string numérica como integer
        $this->assertTrue($validator->passes());
    }
}





