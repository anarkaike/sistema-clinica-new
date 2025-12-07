<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{ScheduleOverride};

class ScheduleOverrideFactory extends Factory
{
    protected $model = ScheduleOverride::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'start_time' => fake()->word(),
            'end_time' => fake()->word(),
            'reason' => fake()->word(),
            'notes' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
        ];
    }
}