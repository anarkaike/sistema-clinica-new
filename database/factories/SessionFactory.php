<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Session};

class SessionFactory extends Factory
{
    protected $model = Session::class;

    public function definition(): array
    {
        return [
            'user_id' => fake()->randomNumber(),
            'ip_address' => fake()->word(),
            'user_agent' => fake()->word(),
            'payload' => fake()->word(),
            'last_activity' => fake()->randomNumber(),
        ];
    }
}