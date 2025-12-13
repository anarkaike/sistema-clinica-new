<?php

namespace Database\Factories;

use App\Models\FailedJob;
use Illuminate\Database\Eloquent\Factories\Factory;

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
            'failed_at' => now(),
        ];
    }
}
