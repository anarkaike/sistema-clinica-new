<?php

namespace Database\Factories;

use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServicePackageItemFactory extends Factory
{
    protected $model = ServicePackageItem::class;

    public function definition(): array
    {
        return [
            'service_package_id' => ServicePackage::factory(),
            'service_id' => Service::factory(),
            'quantity' => fake()->numberBetween(1, 10),
            'unit_price' => fake()->randomFloat(2, 0, 1000),
            'discount_amount' => fake()->randomFloat(2, 0, 1000),
            'total_price' => fake()->randomFloat(2, 0, 1000),
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }
}
