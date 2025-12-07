<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Cache};

class CacheFactory extends Factory
{
    protected $model = Cache::class;

    public function definition(): array
    {
        return [
            'value' => fake()->word(),
            'expiration' => fake()->randomNumber(),
        ];
    }
}