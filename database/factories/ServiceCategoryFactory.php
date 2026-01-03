<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\ServiceCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ServiceCategoryFactory extends Factory
{
    protected $model = ServiceCategory::class;

    public function definition(): array
    {
        return [
            'market_vertical_id' => null,
            'business_id' => null,
            'business_unit_id' => null,
            'name' => fake()->unique()->words(3, true).' '.Str::uuid(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterMaking(function (ServiceCategory $category) {
            if (! $category->market_vertical_id) {
                $mv = MarketVertical::factory()->create([
                    'key' => 'test-'.Str::uuid(),
                ]);
                $category->market_vertical_id = $mv->market_vertical_id;
            }

            if (! $category->business_id) {
                $plan = Plan::factory()->create();
                $business = Business::factory()->create([
                    'market_vertical_id' => $category->market_vertical_id,
                    'plan_id' => $plan->plan_id,
                ]);
                $category->business_id = $business->business_id;
            }

            if (! $category->business_unit_id) {
                $businessUnit = BusinessUnit::factory()->create([
                    'business_id' => $category->business_id,
                ]);
                $category->business_unit_id = $businessUnit->business_unit_id;
            }
        });
    }
}
