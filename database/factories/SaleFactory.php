<?php

namespace Database\Factories;

use App\Models\Sale;
use Illuminate\Database\Eloquent\Factories\Factory;

class SaleFactory extends Factory
{
  protected $model = Sale::class;

  public function definition(): array
  {
    return [
      'total_amount' => fake()->randomFloat(2, 0, 1000),
      'discount_amount' => fake()->randomFloat(2, 0, 1000),
      'final_amount' => fake()->randomFloat(2, 0, 1000),
      'notes' => fake()->word(),
    ];
  }
}
