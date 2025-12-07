<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{SystemNotification};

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
            'read_at' => fake()->word(),
            'related_entity_type' => fake()->word(),
            'related_entity_id' => fake()->randomNumber(),
        ];
    }
}