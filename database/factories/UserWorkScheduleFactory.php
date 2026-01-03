<?php

namespace Database\Factories;

use App\Models\UserWorkSchedule;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserWorkScheduleFactory extends Factory
{
    protected $model = UserWorkSchedule::class;

    public function definition(): array
    {
        return [
            'business_id' => \App\Models\Business::factory(),
            'business_unit_id' => function (array $attributes) {
                return \App\Models\BusinessUnit::factory()->create(['business_id' => $attributes['business_id']])->business_unit_id;
            },
            'user_id' => \App\Models\User::factory(),
            'day_of_week' => fake()->numberBetween(0, 6),
            'period_type' => fake()->randomElement(['morning', 'afternoon', 'night']),
            'start_time' => fake()->time(),
            'end_time' => fake()->time(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
