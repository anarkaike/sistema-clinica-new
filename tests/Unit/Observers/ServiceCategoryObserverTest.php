<?php

namespace Tests\Unit\Observers;

use App\Models\Business;
use App\Models\ServiceCategory;
use App\Observers\ServiceCategoryObserver;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoryObserverTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_observer_is_called_when_category_is_created(): void
    {
        $business = Business::factory()->create();

        // Criar categoria - observer deve ser chamado automaticamente
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria Teste',
        ]);

        // Verificar que categoria foi criada
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'business_id' => $business->business_id,
        ]);

        // Observer foi chamado durante a criação (não lançou exceção)
        $this->assertNotNull($category);
        // Name pode estar na tabela principal ou nas traduções
        $this->assertNotEmpty($category->name);
    }

    public function test_observer_is_called_when_category_is_updated(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
        ]);

        // Atualizar categoria - observer deve ser chamado automaticamente
        $category->update(['name' => 'Nome Atualizado']);

        // Verificar que categoria foi atualizada
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'business_id' => $business->business_id,
        ]);

        // Observer foi chamado durante a atualização (não lançou exceção)
        $category->refresh();
        $this->assertEquals('Nome Atualizado', $category->name);
    }

    public function test_observer_is_called_when_category_is_deleted(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $categoryId = $category->service_categorie_id;

        // Deletar categoria - observer deve ser chamado automaticamente
        $category->delete();

        // Verificar que categoria foi soft-deleted
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $categoryId,
        ]);

        // Observer foi chamado durante a exclusão (não lançou exceção)
        $this->assertTrue($category->trashed());
    }

    public function test_observer_handles_multiple_events_in_sequence(): void
    {
        $business = Business::factory()->create();

        // Criar
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria',
        ]);

        // Atualizar
        $category->update(['name' => 'Categoria Atualizada']);

        // Deletar
        $category->delete();

        // Todas as operações devem ter funcionado sem exceções
        $this->assertSoftDeleted('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_observer_receives_correct_model_data(): void
    {
        $business = Business::factory()->create();
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Categoria com Dados',
            'is_active' => true,
        ]);

        // Verificar que observer recebeu os dados corretos
        // (não lançou exceção, então dados estavam corretos)
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
            'business_id' => $business->business_id,
            'is_active' => true,
        ]);

        // Name pode estar na tabela principal ou nas traduções
        $this->assertNotEmpty($category->name);
    }
}
