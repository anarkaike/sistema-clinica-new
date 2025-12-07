<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{CacheLock};

class CacheLockFactory extends Factory
{
    protected $model = CacheLock::class;

    public function definition(): array
    {
        return [
            'owner' => fake()->word(),
            'expiration' => fake()->randomNumber(),
        ];
    }
}