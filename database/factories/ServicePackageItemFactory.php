<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{ServicePackageItem};

class ServicePackageItemFactory extends Factory
{
    protected $model = ServicePackageItem::class;

    public function definition(): array
    {
        return [
            'service_package_id' => fake()->randomNumber(),
            'service_id' => fake()->randomNumber(),
            'quantity' => fake()->randomNumber(),
            'unit_price' => fake()->randomFloat(2, 0, 1000),
            'discount_amount' => fake()->randomFloat(2, 0, 1000),
            'total_price' => fake()->randomFloat(2, 0, 1000),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}