<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Transaction};

class TransactionFactory extends Factory
{
    protected $model = Transaction::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'sale_id' => fake()->randomNumber(),
            'amount' => fake()->randomFloat(2, 0, 1000),
            'payment_method' => fake()->word(),
            'status' => fake()->word(),
            'transaction_date' => fake()->word(),
            'external_payment_id' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}