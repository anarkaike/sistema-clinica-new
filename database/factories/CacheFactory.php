<?php

namespace Database\Factories;

use App\Models\Cache;
use Illuminate\Database\Eloquent\Factories\Factory;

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
