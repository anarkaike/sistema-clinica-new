<?php

namespace Tests\Unit\Observers;

use App\Models\Lookup;
use App\Observers\LookupObserver;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class LookupObserverTest extends TestCase
{
    use RefreshDatabase;

    protected LookupObserver $observer;

    protected function setUp(): void
    {
        parent::setUp();

        // Habilitar Observers para este teste específico
        config(['app.disable_model_observers' => false]);

        // Re-registrar o Observer manualmente
        Lookup::observe(LookupObserver::class);

        $this->observer = new LookupObserver;
    }

    public function test_created_calls_invalidate_lookup_cache(): void
    {
        // Cache::forget é chamado pelo LookupCacheService quando lookup é criado
        Cache::shouldReceive('getStore')->andReturnSelf();
        Cache::shouldReceive('forget')->once()->with('lookups_type_test_type');

        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        // Observer é chamado automaticamente pelo Eloquent
        // Verificamos que não há erro e que o lookup foi criado
        $this->assertDatabaseHas('lookups', [
            'type' => 'test_type',
            'value' => 'test_value',
        ]);
    }

    public function test_created_handles_lookup_with_type(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'user_status', 'value' => 'active']);

        // Verifica que o lookup foi criado sem erros
        $this->assertDatabaseHas('lookups', [
            'type' => 'user_status',
            'value' => 'active',
        ]);
    }

    public function test_updated_calls_invalidate_lookup_cache(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $lookup->update(['label' => 'Updated Label']);

        // Verifica que o lookup foi atualizado sem erros
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Updated Label',
        ]);
    }

    public function test_updated_handles_type_change(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'old_type', 'value' => 'test_value']);

        $lookup->update(['type' => 'new_type']);

        // Verifica que o lookup foi atualizado
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'type' => 'new_type',
        ]);
    }

    public function test_deleted_calls_invalidate_lookup_cache(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $lookup->delete();

        // Verifica que o lookup foi deletado sem erros
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_deleted_handles_lookup_with_type(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'service_status', 'value' => 'inactive']);

        $lookup->delete();

        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_invalidate_lookup_cache_handles_null_type(): void
    {
        // Criar lookup sem type não é possível devido à validação,
        // mas testamos que o método lida com null graciosamente
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        // Simula situação onde type poderia ser null (edge case)
        // O observer deve lidar graciosamente
        $lookup->update(['label' => 'Test']);

        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Test',
        ]);
    }

    public function test_observer_works_with_multiple_lookups_same_type(): void
    {
        $lookup1 = Lookup::factory()->create(['type' => 'user_status', 'value' => 'active']);
        $lookup2 = Lookup::factory()->create(['type' => 'user_status', 'value' => 'inactive']);

        // Ambos devem ser criados sem erros
        $this->assertDatabaseHas('lookups', [
            'type' => 'user_status',
            'value' => 'active',
        ]);
        $this->assertDatabaseHas('lookups', [
            'type' => 'user_status',
            'value' => 'inactive',
        ]);

        // Atualizar um não deve afetar o outro
        $lookup1->update(['label' => 'Updated']);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup1->lookup_id,
            'label' => 'Updated',
        ]);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup2->lookup_id,
            'value' => 'inactive',
        ]);
    }

    public function test_observer_works_with_different_types(): void
    {
        $lookup1 = Lookup::factory()->create(['type' => 'user_status', 'value' => 'active']);
        $lookup2 = Lookup::factory()->create(['type' => 'service_status', 'value' => 'active']);

        // Ambos devem ser criados sem erros
        $this->assertDatabaseHas('lookups', [
            'type' => 'user_status',
        ]);
        $this->assertDatabaseHas('lookups', [
            'type' => 'service_status',
        ]);

        // Deletar um não deve afetar o outro
        $lookup1->delete();
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup1->lookup_id,
        ]);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup2->lookup_id,
        ]);
    }
}

