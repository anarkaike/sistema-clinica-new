<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_service_category_belongs_to_market_vertical(): void
    {
        $model = new ServiceCategory;
        $relation = $model->marketVertical();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('market_vertical_id', $relation->getForeignKeyName());
        $this->assertEquals('market_vertical_id', $relation->getOwnerKeyName());
    }

    public function test_service_category_belongs_to_business(): void
    {
        $model = new ServiceCategory;
        $relation = $model->business();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('business_id', $relation->getForeignKeyName());
        $this->assertEquals('business_id', $relation->getOwnerKeyName());
    }

    public function test_service_category_belongs_to_business_unit(): void
    {
        $model = new ServiceCategory;
        $relation = $model->businessUnit();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('business_unit_id', $relation->getForeignKeyName());
        $this->assertEquals('business_unit_id', $relation->getOwnerKeyName());
    }

    public function test_service_category_has_many_services(): void
    {
        $model = new ServiceCategory;
        $relation = $model->services();

        $this->assertInstanceOf(HasMany::class, $relation);
        $this->assertEquals('service_categorie_id', $relation->getForeignKeyName());
        $this->assertEquals('service_categorie_id', $relation->getLocalKeyName());
    }

    public function test_service_category_can_load_market_vertical_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $category = ServiceCategory::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'business_id' => $business->business_id,
        ]);

        $category->load('marketVertical');

        $this->assertTrue($category->relationLoaded('marketVertical'));
        $this->assertInstanceOf(MarketVertical::class, $category->marketVertical);
        $this->assertEquals($mv->market_vertical_id, $category->marketVertical->market_vertical_id);
    }

    public function test_service_category_can_load_business_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $category->load('business');

        $this->assertTrue($category->relationLoaded('business'));
        $this->assertInstanceOf(Business::class, $category->business);
        $this->assertEquals($business->business_id, $category->business->business_id);
    }

    public function test_service_category_can_load_business_unit_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $category->load('businessUnit');

        $this->assertTrue($category->relationLoaded('businessUnit'));
        $this->assertInstanceOf(BusinessUnit::class, $category->businessUnit);
        $this->assertEquals($businessUnit->business_unit_id, $category->businessUnit->business_unit_id);
    }

    public function test_service_category_can_load_services_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);
        Service::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        $category->load('services');

        $this->assertTrue($category->relationLoaded('services'));
        $this->assertCount(3, $category->services);
        $this->assertInstanceOf(Service::class, $category->services->first());
    }

    public function test_service_category_soft_deletes(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $category->delete();

        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
        $this->assertNull(ServiceCategory::find($category->service_categorie_id));
        $this->assertNotNull(ServiceCategory::withTrashed()->find($category->service_categorie_id));
    }

    public function test_service_category_casts_is_active_to_boolean(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'is_active' => 1,
        ]);

        $this->assertIsBool($category->is_active);
        $this->assertTrue($category->is_active);

        $category->is_active = 0;
        $category->save();
        $category->refresh();

        $this->assertIsBool($category->is_active);
        $this->assertFalse($category->is_active);
    }

    public function test_service_category_uses_custom_primary_key(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $this->assertEquals('service_categorie_id', $category->getKeyName());
        $this->assertNotNull($category->service_categorie_id);
    }

    public function test_service_category_tenant_owned_scope(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);

        ServiceCategory::factory()->count(2)->create([
            'business_id' => $business1->business_id,
        ]);
        ServiceCategory::factory()->count(3)->create([
            'business_id' => $business2->business_id,
        ]);

        $scoped = ServiceCategory::forBusiness($business1->business_id)->get();

        $this->assertCount(2, $scoped);
        $this->assertTrue($scoped->every(fn ($cat) => $cat->business_id === $business1->business_id));
    }
}
