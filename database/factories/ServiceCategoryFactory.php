<?php

namespace Database\Factories;

use App\Models\ServiceCategory;
use App\Models\MarketVertical;
use App\Models\Business;
use App\Models\BusinessUnit;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServiceCategoryFactory extends Factory
{
    protected $model = ServiceCategory::class;

    public function definition(): array
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        
        return [
            'market_vertical_id' => MarketVertical::factory(),
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => fake()->name(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
