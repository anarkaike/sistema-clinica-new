<?php

namespace Database\Factories;

use App\Models\Migration;
use Illuminate\Database\Eloquent\Factories\Factory;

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
