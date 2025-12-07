<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Lookup};

class LookupFactory extends Factory
{
    protected $model = Lookup::class;

    public function definition(): array
    {
        return [
            'type' => fake()->word(),
            'value' => fake()->word(),
            'label' => fake()->word(),
            'display_order' => fake()->randomNumber(),
            'is_active' => fake()->boolean(),
            'metadata' => [],
            'color_hex' => fake()->word(),
        ];
    }
}