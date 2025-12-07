<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{FailedJob};

class FailedJobFactory extends Factory
{
    protected $model = FailedJob::class;

    public function definition(): array
    {
        return [
            'uuid' => fake()->word(),
            'connection' => fake()->word(),
            'queue' => fake()->word(),
            'payload' => fake()->word(),
            'exception' => fake()->word(),
            'failed_at' => fake()->word(),
        ];
    }
}