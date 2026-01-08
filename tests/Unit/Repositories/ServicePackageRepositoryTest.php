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

class ServicePackageRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServicePackageRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServicePackageRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        ServicePackage::factory()->count(5)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $result = $this->repository->find($package->service_package_id);

        $this->assertInstanceOf(ServicePackage::class, $result);
        $this->assertEquals($package->service_package_id, $result->service_package_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'description' => 'Descrição do pacote',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ServicePackage::class, $result);
        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $result->service_package_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Nome Original',
        ]);

        $result = $this->repository->update($package->service_package_id, ['name' => 'Nome Atualizado', 'total_price' => 600.00]);

        $this->assertTrue($result);
        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $package->service_package_id,
            'name' => 'Nome Atualizado',
            'total_price' => 600.00,
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $result = $this->repository->delete($package->service_package_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('service_packages', [
            'service_package_id' => $package->service_package_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}

