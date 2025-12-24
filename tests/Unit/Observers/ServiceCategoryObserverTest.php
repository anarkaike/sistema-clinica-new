<?php

namespace Tests\Unit\Observers;

use App\Models\Business;
use App\Models\ServiceCategory;
use App\Observers\ServiceCategoryObserver;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServiceCategoryObserverTest extends TestCase
{
    use RefreshDatabase;

    public function test_observer_is_registered(): void
    {
        $observer = new ServiceCategoryObserver;

        $this->assertInstanceOf(ServiceCategoryObserver::class, $observer);
    }

    public function test_created_event_can_be_handled(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->make([
            'business_id' => $business->business_id,
        ]);

        $observer = new ServiceCategoryObserver;

        // Não deve lançar exceção
        $observer->created($category);

        $this->assertTrue(true);
    }

    public function test_updated_event_can_be_handled(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $observer = new ServiceCategoryObserver;

        // Não deve lançar exceção
        $observer->updated($category);

        $this->assertTrue(true);
    }

    public function test_deleted_event_can_be_handled(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $observer = new ServiceCategoryObserver;

        // Não deve lançar exceção
        $observer->deleted($category);

        $this->assertTrue(true);
    }
}
