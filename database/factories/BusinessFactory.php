<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Business};

class BusinessFactory extends Factory
{
    protected $model = Business::class;

    public function definition(): array
    {
        return [
            'market_vertical_id' => fake()->randomNumber(),
            'name' => fake()->name(),
            'plan_id' => fake()->randomNumber(),
            'domain' => fake()->word(),
            'slug' => fake()->word(),
            'colors' => [],
            'images' => [],
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}