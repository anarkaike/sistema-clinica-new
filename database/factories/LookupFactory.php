<?php

namespace Database\Factories;

use App\Models\Lookup;
use Illuminate\Database\Eloquent\Factories\Factory;

class LookupFactory extends Factory
{
    protected $model = Lookup::class;

    public function definition(): array
    {
        return [
            'type' => fake()->unique()->word().'_'.fake()->randomNumber(5),
            'value' => fake()->unique()->word().'_'.fake()->randomNumber(5),
            'label' => fake()->word(),
            'display_order' => fake()->randomNumber(),
            'is_active' => fake()->boolean(),
            'metadata' => [],
            'color_hex' => fake()->hexColor(),
        ];
    }
}
