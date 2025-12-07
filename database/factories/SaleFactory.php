<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Sale};

class SaleFactory extends Factory
{
    protected $model = Sale::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_patient_id' => fake()->randomNumber(),
            'total_amount' => fake()->randomFloat(2, 0, 1000),
            'discount_amount' => fake()->randomFloat(2, 0, 1000),
            'final_amount' => fake()->randomFloat(2, 0, 1000),
            'status' => fake()->word(),
            'notes' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}