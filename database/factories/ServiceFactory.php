<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServiceFactory extends Factory
{
    protected $model = Service::class;

    public function definition(): array
    {
        return [
            'business_id' => 1,
            'business_unit_id' => null,
            'service_categorie_id' => null,
            'name' => $this->faker->words(2, true),
            'description' => $this->faker->sentence(),
            'duration_minutes' => $this->faker->numberBetween(30, 120),
            'price' => $this->faker->randomFloat(2, 50, 500),
            'price_promotional' => $this->faker->randomFloat(2, 30, 400),
            'min_sessions' => $this->faker->numberBetween(1, 1),
            'max_sessions' => $this->faker->numberBetween(1, 10),
            'session_frequency_notes' => $this->faker->sentence(6),
            'pre_service_recommendations' => $this->faker->sentence(8),
            'post_service_recommendations' => $this->faker->sentence(8),
            'is_active' => true,
            'is_package_only' => false,
        ];
    }
}
