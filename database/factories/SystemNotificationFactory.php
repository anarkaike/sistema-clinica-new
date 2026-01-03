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
            'business_id' => \App\Models\Business::factory(),
            'business_unit_id' => function (array $attributes) {
                return \App\Models\BusinessUnit::factory()->create(['business_id' => $attributes['business_id']])->business_unit_id;
            },
            'user_id' => \App\Models\User::factory(),
            'title' => fake()->word(),
            'message' => fake()->word(),
            'type' => fake()->word(),
            'status' => 'unread',
            'category_lookup_id' => null,
            'subcategory_lookup_id' => null,
            'read_at' => null,
            'related_entity_type' => fake()->word(),
            'related_entity_id' => fake()->randomNumber(),
        ];
    }
}
