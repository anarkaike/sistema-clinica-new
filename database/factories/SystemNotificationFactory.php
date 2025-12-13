<?php

namespace Database\Factories;

use App\Models\SystemNotification;
use Illuminate\Database\Eloquent\Factories\Factory;

class SystemNotificationFactory extends Factory
{
    protected $model = SystemNotification::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'title' => fake()->word(),
            'message' => fake()->word(),
            'type' => fake()->word(),
            'status' => fake()->word(),
            'category_lookup_id' => fake()->randomNumber(),
            'subcategory_lookup_id' => fake()->randomNumber(),
            'read_at' => now(),
            'related_entity_type' => fake()->word(),
            'related_entity_id' => fake()->randomNumber(),
        ];
    }
}
