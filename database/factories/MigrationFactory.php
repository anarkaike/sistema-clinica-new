<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Migration};

class MigrationFactory extends Factory
{
    protected $model = Migration::class;

    public function definition(): array
    {
        return [
            'migration' => fake()->word(),
            'batch' => fake()->randomNumber(),
        ];
    }
}