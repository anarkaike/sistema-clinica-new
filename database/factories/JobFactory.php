<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Job};

class JobFactory extends Factory
{
    protected $model = Job::class;

    public function definition(): array
    {
        return [
            'queue' => fake()->word(),
            'payload' => fake()->word(),
            'attempts' => fake()->randomNumber(),
            'reserved_at' => fake()->randomNumber(),
            'available_at' => fake()->randomNumber(),
        ];
    }
}