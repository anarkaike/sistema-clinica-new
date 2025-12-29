<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Sale;
use App\Models\UserPatient;
use Illuminate\Database\Eloquent\Factories\Factory;

class SaleFactory extends Factory
{
    protected $model = Sale::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'business_unit_id' => null,
            'user_patient_id' => null,
            'total_amount' => fake()->randomFloat(2, 50, 1000),
            'discount_amount' => fake()->randomFloat(2, 0, 200),
            'final_amount' => fake()->randomFloat(2, 50, 1000),
            'status_lookup_id' => null,
            'notes' => fake()->sentence(),
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterMaking(function (Sale $sale) {
            $business = null;

            if ($sale->business_unit_id) {
                $businessUnit = BusinessUnit::find($sale->business_unit_id);
                if ($businessUnit) {
                    $sale->business_id ??= $businessUnit->business_id;
                }
            }

            if ($sale->business_id) {
                $business = Business::find($sale->business_id);
            }

            if (! $business) {
                $business = Business::factory()->create();
                $sale->business_id = $business->business_id;
            }

            if (! $sale->business_unit_id) {
                $sale->business_unit_id = BusinessUnit::factory()->create([
                    'business_id' => $sale->business_id,
                ])->business_unit_id;
            }

            if (! $sale->user_patient_id) {
                $sale->user_patient_id = UserPatient::factory()->create()->user_patient_id;
            }
        });
    }
}
