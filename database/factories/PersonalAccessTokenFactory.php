<?php

namespace Database\Factories;

use App\Models\PersonalAccessToken;
use Illuminate\Database\Eloquent\Factories\Factory;

class PersonalAccessTokenFactory extends Factory
{
    protected $model = PersonalAccessToken::class;

    public function definition(): array
    {
        return [
            'tokenable_type' => fake()->word(),
            'tokenable_id' => fake()->randomNumber(),
            'name' => fake()->name(),
            'token' => fake()->word(),
            'abilities' => fake()->word(),
            'last_used_at' => now(),
            'expires_at' => now(),
        ];
    }
}
