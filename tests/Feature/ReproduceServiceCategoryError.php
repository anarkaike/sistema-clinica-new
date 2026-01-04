<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\ServiceCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReproduceServiceCategoryError extends TestCase
{
    use RefreshDatabase;

    public function test_reproduce_foreign_key_error()
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        // Attempt to create ServiceCategory
        try {
            $category = ServiceCategory::factory()->create([
                'market_vertical_id' => $mv->market_vertical_id,
                'business_id' => $business->business_id,
                'business_unit_id' => $businessUnit->business_unit_id,
                'name' => 'Categoria Teste',
                'image' => 'path/to/image.jpg',
                'color' => '#FF5733',
                'icon' => 'icon-name',
                'is_active' => true,
            ]);
            $this->assertTrue(true);
        } catch (\Exception $e) {
            dump([
                'error' => $e->getMessage(),
                'market_vertical_id' => $mv->market_vertical_id,
                'business_id' => $business->business_id,
                'business_unit_id' => $businessUnit->business_unit_id,
                'business_unit_business_id' => $businessUnit->business_id,
            ]);
            throw $e;
        }
    }
}
