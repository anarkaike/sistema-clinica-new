<?php

namespace Tests\Unit\Http\Resources;

use App\Http\Resources\ServiceCategoryResource;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\ServiceCategory;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryResourceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_resource_returns_correct_structure(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $category = ServiceCategory::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Teste',
            'image' => 'path/to/image.jpg',
            'color' => '#FF5733',
            'icon' => 'icon-name',
            'is_active' => true,
        ]);

        $resource = new ServiceCategoryResource($category);
        $array = $resource->toArray(request());

        $this->assertIsArray($array);
        $this->assertArrayHasKey('id', $array);
        $this->assertArrayHasKey('business_id', $array);
        $this->assertArrayHasKey('business_unit_id', $array);
        $this->assertArrayHasKey('market_vertical_id', $array);
        $this->assertArrayHasKey('name', $array);
        $this->assertArrayHasKey('image', $array);
        $this->assertArrayHasKey('color', $array);
        $this->assertArrayHasKey('icon', $array);
        $this->assertArrayHasKey('is_active', $array);
        $this->assertArrayHasKey('created_at', $array);
        $this->assertArrayHasKey('updated_at', $array);
        $this->assertArrayHasKey('deleted_at', $array);
    }

    public function test_resource_maps_service_categorie_id_to_id(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $resource = new ServiceCategoryResource($category);
        $array = $resource->toArray(request());

        $this->assertEquals($category->service_categorie_id, $array['id']);
    }

    public function test_resource_formats_timestamps_as_iso(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $resource = new ServiceCategoryResource($category);
        $array = $resource->toArray(request());

        $this->assertNotNull($array['created_at']);
        $this->assertNotNull($array['updated_at']);
        $this->assertIsString($array['created_at']);
        $this->assertIsString($array['updated_at']);
    }

    public function test_resource_handles_null_optional_fields(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'image' => null,
            'color' => null,
            'icon' => null,
        ]);
        $category->forceFill([
            'business_unit_id' => null,
            'market_vertical_id' => null,
        ])->save();

        $resource = new ServiceCategoryResource($category);
        $array = $resource->toArray(request());

        $this->assertNull($array['image']);
        $this->assertNull($array['color']);
        $this->assertNull($array['icon']);
        $this->assertNull($array['business_unit_id']);
        $this->assertNull($array['market_vertical_id']);
        $this->assertNull($array['deleted_at']);
    }

    public function test_resource_casts_is_active_to_boolean(): void
    {
        $business = Business::factory()->create();

        $categoryActive = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);

        $categoryInactive = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'is_active' => false,
        ]);

        $resourceActive = new ServiceCategoryResource($categoryActive);
        $resourceInactive = new ServiceCategoryResource($categoryInactive);

        $arrayActive = $resourceActive->toArray(request());
        $arrayInactive = $resourceInactive->toArray(request());

        $this->assertTrue($arrayActive['is_active']);
        $this->assertFalse($arrayInactive['is_active']);
        $this->assertIsBool($arrayActive['is_active']);
        $this->assertIsBool($arrayInactive['is_active']);
    }

    public function test_resource_includes_all_fields(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $category = ServiceCategory::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Categoria Completa',
            'image' => 'image.jpg',
            'color' => '#00FF00',
            'icon' => 'icon',
            'is_active' => true,
        ]);

        $resource = new ServiceCategoryResource($category);
        $array = $resource->toArray(request());

        $this->assertEquals($category->service_categorie_id, $array['id']);
        $this->assertEquals($business->business_id, $array['business_id']);
        $this->assertEquals($businessUnit->business_unit_id, $array['business_unit_id']);
        $this->assertEquals($mv->market_vertical_id, $array['market_vertical_id']);
        $this->assertEquals('Categoria Completa', $array['name']);
        $this->assertEquals('image.jpg', $array['image']);
        $this->assertEquals('#00FF00', $array['color']);
        $this->assertEquals('icon', $array['icon']);
    }
}
