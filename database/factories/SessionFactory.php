<?php

namespace Database\Factories;

use App\Models\Session;
use Illuminate\Database\Eloquent\Factories\Factory;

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
