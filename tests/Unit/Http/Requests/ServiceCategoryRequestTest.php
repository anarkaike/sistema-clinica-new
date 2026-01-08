<?php

namespace Tests\Unit\Http\Requests;

use App\Http\Requests\ServiceCategoryRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class ServiceCategoryRequestTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getStoreRules(): array
    {
        $request = new ServiceCategoryRequest;

        return array_merge($request->commonRules(), $request->storeRules());
    }

    protected function getUpdateRules(): array
    {
        $request = new ServiceCategoryRequest;

        return array_merge($request->commonRules(), $request->updateRules());
    }

    public function test_store_requires_name(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_store_validates_name_max_length(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => str_repeat('a', 256),
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_store_validates_color_regex(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'color' => 'invalid-color',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('color', $validator->errors()->toArray());
    }

    public function test_store_accepts_valid_color_format(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'color' => '#FF5733',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_store_validates_image_max_length(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'image' => str_repeat('a', 501),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('image', $validator->errors()->toArray());
    }

    public function test_store_validates_icon_max_length(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'icon' => str_repeat('a', 101),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('icon', $validator->errors()->toArray());
    }

    public function test_store_validates_market_vertical_exists(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'market_vertical_id' => 99999,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('market_vertical_id', $validator->errors()->toArray());
    }

    public function test_store_validates_business_id_exists(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'business_id' => 99999,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
    }

    public function test_store_validates_business_unit_exists(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => true,
            'business_unit_id' => 99999,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_unit_id', $validator->errors()->toArray());
    }

    public function test_store_validates_is_active_boolean(): void
    {
        $rules = $this->getStoreRules();
        $data = [
            'name' => 'Categoria',
            'is_active' => 'not-a-boolean',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('is_active', $validator->errors()->toArray());
    }

    public function test_store_validation_passes_with_valid_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $rules = $this->getStoreRules();
        $data = [
            'market_vertical_id' => $mv->market_vertical_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'image' => 'path/to/image.jpg',
            'color' => '#FF5733',
            'icon' => 'icon-name',
            'is_active' => true,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_update_allows_optional_fields(): void
    {
        $rules = $this->getUpdateRules();
        $data = [];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_update_validates_color_regex_when_provided(): void
    {
        $rules = $this->getUpdateRules();
        $data = [
            'color' => 'invalid',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('color', $validator->errors()->toArray());
    }

    public function test_update_validates_name_max_length_when_provided(): void
    {
        $rules = $this->getUpdateRules();
        $data = [
            'name' => str_repeat('a', 256),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_update_validation_passes_with_valid_data(): void
    {
        $rules = $this->getUpdateRules();
        $data = [
            'name' => 'Categoria Atualizada',
            'color' => '#00FF00',
            'is_active' => false,
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }
}
