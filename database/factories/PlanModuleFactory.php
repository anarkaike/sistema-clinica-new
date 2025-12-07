<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{PlanModule};

class PlanModuleFactory extends Factory
{
    protected $model = PlanModule::class;

    public function definition(): array
    {
        return [
            'module_id' => fake()->randomNumber(),
            'created_by' => fake()->randomNumber(),
        ];
    }
}