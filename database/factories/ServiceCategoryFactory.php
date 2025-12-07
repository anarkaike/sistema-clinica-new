<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{ServiceCategory};

class ServiceCategoryFactory extends Factory
{
    protected $model = ServiceCategory::class;

    public function definition(): array
    {
        return [
            'market_vertical_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'name' => fake()->name(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}