<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{ApiKey};

class ApiKeyFactory extends Factory
{
    protected $model = ApiKey::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'name' => fake()->name(),
            'secret_hash' => fake()->word(),
            'last_four' => fake()->word(),
            'scopes' => [],
            'last_used_at' => fake()->word(),
            'expires_at' => fake()->word(),
            'revoked_at' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
        ];
    }
}