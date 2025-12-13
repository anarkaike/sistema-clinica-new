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
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'day_of_week' => fake()->randomNumber(),
            'period_type' => fake()->word(),
            'start_time' => fake()->word(),
            'end_time' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
