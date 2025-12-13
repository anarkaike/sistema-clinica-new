<?php

namespace Database\Factories;

use App\Models\SaleItem;
use Illuminate\Database\Eloquent\Factories\Factory;

class SaleItemFactory extends Factory
{
    protected $model = SaleItem::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'sale_id' => fake()->randomNumber(),
            'service_id' => fake()->randomNumber(),
            'quantity' => fake()->randomNumber(),
            'unit_price' => fake()->randomFloat(2, 0, 1000),
            'total_price' => fake()->randomFloat(2, 0, 1000),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
