<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Service};

class ServiceFactory extends Factory
{
    protected $model = Service::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'service_categorie_id' => fake()->randomNumber(),
            'name' => fake()->name(),
            'description' => fake()->word(),
            'duration_minutes' => fake()->randomNumber(),
            'price' => fake()->randomFloat(2, 0, 1000),
            'price_promotional' => fake()->randomFloat(2, 0, 1000),
            'min_sessions' => fake()->randomNumber(),
            'max_sessions' => fake()->randomNumber(),
            'session_frequency_notes' => fake()->word(),
            'pre_service_recommendations' => fake()->word(),
            'post_service_recommendations' => fake()->word(),
            'is_active' => fake()->boolean(),
            'is_package_only' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}