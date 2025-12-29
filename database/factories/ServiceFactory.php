<?php

namespace Database\Factories;

use App\Models\Service;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\ServiceCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServiceFactory extends Factory
{
    protected $model = Service::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'business_unit_id' => null,
            'service_categorie_id' => null,
            'name' => $this->faker->words(2, true),
            'description' => $this->faker->sentence(),
            'duration_minutes' => $this->faker->numberBetween(30, 120),
            'price' => $this->faker->randomFloat(2, 50, 500),
            'price_promotional' => $this->faker->randomFloat(2, 30, 400),
            'min_sessions' => $this->faker->numberBetween(1, 1),
            'max_sessions' => $this->faker->numberBetween(1, 10),
            'session_frequency_notes' => $this->faker->sentence(6),
            'pre_service_recommendations' => $this->faker->sentence(8),
            'post_service_recommendations' => $this->faker->sentence(8),
            'is_active' => true,
            'is_package_only' => false,
        ];
    }

    public function configure(): static
    {
        $callback = function (Service $service) {
            $business = $service->business_id ? Business::find($service->business_id) : null;

            if (! $business) {
                $business = Business::factory()->create();
                $service->business_id = $business->business_id;
            }

            $businessUnit = $service->business_unit_id ? BusinessUnit::find($service->business_unit_id) : null;

            if (! $businessUnit) {
                $businessUnit = BusinessUnit::factory()->create([
                    'business_id' => $business->business_id,
                ]);
                $service->business_unit_id = $businessUnit->business_unit_id;
            }

            $serviceCategory = $service->service_categorie_id ? ServiceCategory::find($service->service_categorie_id) : null;

            if (! $serviceCategory) {
                $serviceCategory = ServiceCategory::factory()->create([
                    'market_vertical_id' => $business->market_vertical_id,
                    'business_id' => $business->business_id,
                    'business_unit_id' => $service->business_unit_id,
                ]);
                $service->service_categorie_id = $serviceCategory->service_categorie_id;
            }
        };

        return $this->afterMaking($callback)->afterCreating(function (Service $service) use ($callback) {
            $callback($service);
            $service->save();
        });
    }
}

