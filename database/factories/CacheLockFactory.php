<?php

namespace Database\Factories;

use App\Models\CacheLock;
use Illuminate\Database\Eloquent\Factories\Factory;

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
