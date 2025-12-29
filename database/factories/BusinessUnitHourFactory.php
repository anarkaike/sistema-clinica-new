<?php

namespace Database\Factories;

use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use Illuminate\Database\Eloquent\Factories\Factory;

class BusinessUnitHourFactory extends Factory
{
    protected $model = BusinessUnitHour::class;

    public function definition(): array
    {
        $openingTime = fake()->time('H:i');
        $closingTime = fake()->time('H:i');

        if ($closingTime <= $openingTime) {
            $closingTime = now()->setTimeFromTimeString($openingTime)->addHour()->format('H:i');
        }

        return [
            'business_unit_id' => BusinessUnit::factory(),
            'day_of_week' => fake()->numberBetween(0, 6),
            'opening_time' => $openingTime,
            'closing_time' => $closingTime,
            'is_closed' => fake()->boolean(),
        ];
    }
}
