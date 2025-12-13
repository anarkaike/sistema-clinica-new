<?php

namespace Database\Factories;

use App\Models\MarketVertical;
use Illuminate\Database\Eloquent\Factories\Factory;

class MarketVerticalFactory extends Factory
{
    protected $model = MarketVertical::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'key' => fake()->word(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
