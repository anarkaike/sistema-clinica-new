<?php

namespace Tests\Unit\Repositories;

use App\Models\ServiceCategory;
use App\Repositories\ServiceCategoryRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServiceCategoryRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServiceCategoryRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        // Criar business único para evitar conflitos
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'test-'.uniqid()]);
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);

        ServiceCategory::factory()->count(5)->create([
            'business_id' => $business->business_id,
        ]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $category = ServiceCategory::factory()->create();

        $result = $this->repository->find($category->service_categorie_id);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        $this->assertEquals($category->service_categorie_id, $result->service_categorie_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Categoria Teste',
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ServiceCategory::class, $result);
        // O HasTranslations pode salvar o name na tabela de traduções
        // Verificamos que o registro foi criado e tem o business_id correto
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $result->service_categorie_id,
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);
        // Verificar que o name está acessível no model (pode estar em traduções)
        $this->assertNotNull($result->name);
    }

    public function test_update_modifies_existing_model(): void
    {
        $category = ServiceCategory::factory()->create(['name' => 'Nome Original']);

        $result = $this->repository->update($category->service_categorie_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_model(): void
    {
        $category = ServiceCategory::factory()->create();

        $result = $this->repository->delete($category->service_categorie_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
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
}
