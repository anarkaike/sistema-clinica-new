<?php

namespace Database\Factories;

use App\Models\BusinessUnitHour;
use Illuminate\Database\Eloquent\Factories\Factory;

class BusinessUnitHourFactory extends Factory
{
    protected $model = BusinessUnitHour::class;

    public function definition(): array
    {
        return [
            'business_unit_id' => fake()->randomNumber(),
            'day_of_week' => fake()->randomNumber(),
            'opening_time' => fake()->word(),
            'closing_time' => fake()->word(),
            'is_closed' => fake()->boolean(),
        ];
    }
}
