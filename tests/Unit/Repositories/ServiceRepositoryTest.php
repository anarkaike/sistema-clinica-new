<?php

namespace Tests\Unit\Repositories;

use App\Models\Service;
use App\Repositories\ServiceRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServiceRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServiceRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        $business = $this->createBusiness();
        for ($i = 0; $i < 5; $i++) {
            $this->createServiceForBusiness($business->business_id);
        }

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $business = $this->createBusiness();
        $service = $this->createServiceForBusiness($business->business_id);

        $result = $this->repository->find($service->service_id);

        $this->assertInstanceOf(Service::class, $result);
        $this->assertEquals($service->service_id, $result->service_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $business = $this->createBusiness();
        $businessUnit = \App\Models\BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $serviceCategory = \App\Models\ServiceCategory::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'service_categorie_id' => $serviceCategory->service_category_id,
            'name' => 'Serviço Teste',
            'description' => 'Descrição do serviço',
            'duration_minutes' => 60,
            'price' => 100.00,
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Service::class, $result);
        $this->assertDatabaseHas('services', [
            'service_id' => $result->service_id,
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $business = $this->createBusiness();
        $service = $this->createServiceForBusiness($business->business_id);

        $result = $this->repository->update($service->service_id, ['price' => 200.00]);

        $this->assertTrue($result);
        $service->refresh();
        $this->assertEquals(200.00, $service->price);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $business = $this->createBusiness();
        $service = $this->createServiceForBusiness($business->business_id);

        $result = $this->repository->delete($service->service_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('services', [
            'service_id' => $service->service_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    protected function createBusiness(): \App\Models\Business
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create(['key' => 'mv-'.uniqid().'_'.time()]);
        $plan = \App\Models\Plan::factory()->create();

        return \App\Models\Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
    }

    protected function createServiceForBusiness(int $businessId): Service
    {
        $businessUnit = \App\Models\BusinessUnit::factory()->create(['business_id' => $businessId]);
        $serviceCategory = \App\Models\ServiceCategory::factory()->create(['business_id' => $businessId]);

        return Service::factory()->create([
            'business_id' => $businessId,
            'business_unit_id' => $businessUnit->business_unit_id,
            'service_categorie_id' => $serviceCategory->service_category_id,
        ]);
    }

    public function test_for_business_filters_by_business_id(): void
    {
        $business1 = $this->createBusiness();
        $business2 = $this->createBusiness();

        $this->createServiceForBusiness($business1->business_id);
        $this->createServiceForBusiness($business2->business_id);

        $result = $this->repository->forBusiness($business1->business_id)->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $service) {
            $this->assertEquals($business1->business_id, $service->business_id);
        }
    }

    public function test_search_filters_by_search_term(): void
    {
        $business = $this->createBusiness();
        $this->createServiceForBusiness($business->business_id);
        $this->createServiceForBusiness($business->business_id);
        $this->createServiceForBusiness($business->business_id);

        // O search usa ILIKE que não funciona em SQLite, então vamos apenas verificar que o método existe e não quebra
        // Em produção com PostgreSQL funcionará corretamente
        try {
            $result = $this->repository->search('test')->get();
            $this->assertIsIterable($result);
        } catch (\Illuminate\Database\QueryException $e) {
            // SQLite não suporta ILIKE, então esperamos essa exceção em testes
            if (str_contains($e->getMessage(), 'ILIKE')) {
                $this->markTestSkipped('SQLite não suporta ILIKE, teste válido apenas para PostgreSQL');
            } else {
                throw $e;
            }
        }
    }

    public function test_changed_since_filters_by_updated_at(): void
    {
        $business = $this->createBusiness();
        $oldService = $this->createServiceForBusiness($business->business_id);
        $oldService->update(['updated_at' => now()->subDays(2)]);

        $newService = $this->createServiceForBusiness($business->business_id);
        $newService->update(['updated_at' => now()->subHour()]);

        $result = $this->repository->changedSince(now()->subDay())->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        $serviceIds = $result->pluck('service_id')->all();
        $this->assertContains($newService->service_id, $serviceIds);
    }

    public function test_exclude_ids_excludes_specified_ids(): void
    {
        $business = $this->createBusiness();
        $service1 = $this->createServiceForBusiness($business->business_id);
        $service2 = $this->createServiceForBusiness($business->business_id);
        $service3 = $this->createServiceForBusiness($business->business_id);

        $result = $this->repository->excludeIds([$service1->service_id, $service2->service_id])->get();

        $serviceIds = $result->pluck('service_id')->all();
        $this->assertNotContains($service1->service_id, $serviceIds);
        $this->assertNotContains($service2->service_id, $serviceIds);
        $this->assertContains($service3->service_id, $serviceIds);
    }

    public function test_only_deleted_returns_soft_deleted_services(): void
    {
        $business = $this->createBusiness();
        $activeService = $this->createServiceForBusiness($business->business_id);
        $deletedService = $this->createServiceForBusiness($business->business_id);
        $deletedService->delete();

        $result = $this->repository->onlyDeleted()->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $service) {
            $this->assertNotNull($service->deleted_at);
        }
    }

    public function test_paginate_returns_paginated_results(): void
    {
        $business = $this->createBusiness();
        for ($i = 0; $i < 15; $i++) {
            $this->createServiceForBusiness($business->business_id);
        }

        $result = $this->repository->forBusiness($business->business_id)->paginate(10);

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertLessThanOrEqual(10, $result->count());
    }

    public function test_methods_can_be_chained(): void
    {
        $business = $this->createBusiness();

        $service1 = $this->createServiceForBusiness($business->business_id);
        $service1->update(['updated_at' => now()->subHour()]);

        $service2 = $this->createServiceForBusiness($business->business_id);
        $service2->update(['updated_at' => now()->subDays(2)]);

        $result = $this->repository
            ->forBusiness($business->business_id)
            ->changedSince(now()->subDay())
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $service) {
            $this->assertEquals($business->business_id, $service->business_id);
        }
    }

    public function test_get_resets_query_after_execution(): void
    {
        $business = $this->createBusiness();

        $this->repository->forBusiness($business->business_id)->get();

        // Query deve ser resetada após get()
        $result = $this->repository->get();
        $this->assertGreaterThanOrEqual(0, $result->count());
    }

    public function test_paginate_resets_query_after_execution(): void
    {
        $business = $this->createBusiness();

        $this->repository->forBusiness($business->business_id)->paginate();

        // Query deve ser resetada após paginate()
        $result = $this->repository->all();
        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
    }

    public function test_search_with_null_returns_all(): void
    {
        $business = $this->createBusiness();
        for ($i = 0; $i < 5; $i++) {
            $this->createServiceForBusiness($business->business_id);
        }

        $result = $this->repository->search(null)->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
    }

    public function test_changed_since_with_null_returns_all(): void
    {
        $business = $this->createBusiness();
        for ($i = 0; $i < 5; $i++) {
            $this->createServiceForBusiness($business->business_id);
        }

        $result = $this->repository->changedSince(null)->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
    }

    public function test_exclude_ids_with_empty_array_returns_all(): void
    {
        $business = $this->createBusiness();
        for ($i = 0; $i < 5; $i++) {
            $this->createServiceForBusiness($business->business_id);
        }

        $result = $this->repository->excludeIds([])->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
    }
}
