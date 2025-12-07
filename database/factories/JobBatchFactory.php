<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{JobBatch};

class JobBatchFactory extends Factory
{
    protected $model = JobBatch::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'total_jobs' => fake()->randomNumber(),
            'pending_jobs' => fake()->randomNumber(),
            'failed_jobs' => fake()->randomNumber(),
            'failed_job_ids' => fake()->word(),
            'options' => fake()->word(),
            'cancelled_at' => fake()->randomNumber(),
            'finished_at' => fake()->randomNumber(),
        ];
    }
}