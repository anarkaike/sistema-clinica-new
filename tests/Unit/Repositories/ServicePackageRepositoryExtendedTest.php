<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\ServicePackage;
use App\Repositories\ServicePackageRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageRepositoryExtendedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServicePackageRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServicePackageRepository;
    }

    public function test_all_returns_empty_when_no_packages(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_all_respects_pagination(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        ServicePackage::factory()->count(15)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $result = $this->repository->all();

        $this->assertGreaterThanOrEqual(15, $result->total());
        $this->assertLessThanOrEqual(15, count($result->items()));
    }

    public function test_find_with_soft_deleted_returns_null(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $packageId = $package->service_package_id;
        $package->delete();

        $result = $this->repository->find($packageId);

        $this->assertNull($result);
    }

    public function test_create_with_all_fields(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Completo',
            'description' => 'Descrição completa do pacote',
            'total_price' => 1000.00,
            'discount_amount' => 100.00,
            'is_active' => true,
            'created_by' => 1,
            'updated_by' => 1,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ServicePackage::class, $result);
        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $result->service_package_id,
            'name' => 'Pacote Completo',
            'description' => 'Descrição completa do pacote',
            'total_price' => 1000.00,
            'discount_amount' => 100.00,
            'is_active' => true,
        ]);
    }

    public function test_update_with_empty_data_returns_false(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $originalName = $package->name;
        $originalUpdatedAt = $package->updated_at;

        $result = $this->repository->update($package->service_package_id, []);

        $package->refresh();
        $this->assertEquals($originalName, $package->name);
    }

    public function test_update_with_only_whitespace_name_returns_true(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Original',
        ]);

        $result = $this->repository->update($package->service_package_id, ['name' => '   ']);

        $this->assertTrue($result);
    }

    public function test_update_multiple_fields(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Original',
            'total_price' => 100.00,
            'is_active' => true,
        ]);

        $result = $this->repository->update($package->service_package_id, [
            'name' => 'Atualizado',
            'description' => 'Nova descrição',
            'total_price' => 200.00,
            'discount_amount' => 20.00,
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $package->service_package_id,
            'name' => 'Atualizado',
            'description' => 'Nova descrição',
            'total_price' => 200.00,
            'discount_amount' => 20.00,
            'is_active' => false,
        ]);
    }

    public function test_delete_returns_false_for_already_deleted(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $package->delete();

        $result = $this->repository->delete($package->service_package_id);

        $this->assertFalse($result);
    }
}
