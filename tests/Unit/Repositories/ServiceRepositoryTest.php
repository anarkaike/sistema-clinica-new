<?php

namespace Tests\Unit\Repositories;

use App\Models\Service;
use App\Repositories\ServiceRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServiceRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected ServiceRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServiceRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        Service::factory()->count(5)->create();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $service = Service::factory()->create();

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
        $data = [
            'business_id' => 1,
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
            'name' => 'Serviço Teste',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $service = Service::factory()->create(['name' => 'Nome Original']);

        $result = $this->repository->update($service->service_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('services', [
            'service_id' => $service->service_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $service = Service::factory()->create();

        $result = $this->repository->delete($service->service_id);

        $this->assertTrue($result);
        $this->assertDatabaseMissing('services', [
            'service_id' => $service->service_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
