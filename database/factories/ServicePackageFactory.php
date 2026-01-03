<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\ServicePackage;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServicePackageFactory extends Factory
{
    protected $model = ServicePackage::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'description' => fake()->word(),
            'total_price' => fake()->randomFloat(2, 0, 1000),
            'discount_amount' => fake()->randomFloat(2, 0, 1000),
            'is_active' => fake()->boolean(),
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterMaking(function (ServicePackage $package) {
            if (! $package->business_id) {
                $business = Business::factory()->create();
                $package->business_id = $business->business_id;
            }

            if (! $package->business_unit_id) {
                $businessUnit = BusinessUnit::factory()->create([
                    'business_id' => $package->business_id,
                ]);
                $package->business_unit_id = $businessUnit->business_unit_id;
            }
        });
    }
}
