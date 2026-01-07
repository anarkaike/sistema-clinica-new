<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'name' => $this->faker->words(2, true),
            'sku' => $this->faker->words(2, true),
            'description' => $this->faker->sentence(),
            'price' => $this->faker->randomFloat(2, 1, 1000),
            'is_active' => true,
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,

        ];
    }
}
