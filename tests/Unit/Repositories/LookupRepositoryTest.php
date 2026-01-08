<?php

namespace Tests\Unit\Repositories;

use App\Models\Lookup;
use App\Repositories\LookupRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class LookupRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected LookupRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new LookupRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        Lookup::factory()->count(5)->create(['type' => 'test_type']);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value', 'label' => 'Test Label']);

        $result = $this->repository->find($lookup->lookup_id);

        $this->assertInstanceOf(Lookup::class, $result);
        $this->assertEquals($lookup->lookup_id, $result->lookup_id);
        $this->assertEquals('test_type', $result->type);
        $this->assertEquals('test_value', $result->value);
        $this->assertEquals('Test Label', $result->label);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $data = [
            'type' => 'test_type',
            'value' => 'test_value',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => ['key' => 'value'],
            'color_hex' => '#FF0000',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Lookup::class, $result);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $result->lookup_id,
            'type' => 'test_type',
            'value' => 'test_value',
            'label' => 'Test Label',
        ]);
        $this->assertEquals(1, $result->display_order);
        $this->assertTrue($result->is_active);
        $this->assertEquals(['key' => 'value'], $result->metadata);
        $this->assertEquals('#FF0000', $result->color_hex);
    }

    public function test_create_with_minimal_data(): void
    {
        $data = [
            'type' => 'minimal_type',
            'value' => 'minimal_value',
            'label' => 'Minimal Label',
            'display_order' => 0,
            'is_active' => false,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Lookup::class, $result);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $result->lookup_id,
            'type' => 'minimal_type',
            'value' => 'minimal_value',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'old_value', 'label' => 'Old Label']);

        $result = $this->repository->update($lookup->lookup_id, [
            'label' => 'Updated Label',
            'display_order' => 99,
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Updated Label',
            'display_order' => 99,
            'is_active' => false,
        ]);
    }

    public function test_update_partial_fields(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value', 'label' => 'Original']);

        $result = $this->repository->update($lookup->lookup_id, ['label' => 'Only Label Changed']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Only Label Changed',
            'type' => 'test_type', // Não mudou
            'value' => 'test_value', // Não mudou
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['label' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_update_with_metadata(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result = $this->repository->update($lookup->lookup_id, [
            'metadata' => ['new' => 'data', 'nested' => ['key' => 'value']],
        ]);

        $this->assertTrue($result);
        $lookup->refresh();
        $this->assertEquals(['new' => 'data', 'nested' => ['key' => 'value']], $lookup->metadata);
    }

    public function test_delete_removes_model(): void
    {
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value']);

        $result = $this->repository->delete($lookup->lookup_id);

        $this->assertTrue($result);
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_all_returns_empty_when_no_lookups(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
        $this->assertCount(0, $result->items());
    }

    public function test_find_with_invalid_id_returns_null(): void
    {
        $result = $this->repository->find(0);

        $this->assertNull($result);
    }

    public function test_create_preserves_all_fields(): void
    {
        $data = [
            'type' => 'complete_type',
            'value' => 'complete_value',
            'label' => 'Complete Label',
            'display_order' => 42,
            'is_active' => true,
            'metadata' => ['domain' => 'test', 'priority' => 'high'],
            'color_hex' => '#00FF00',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Lookup::class, $result);
        $this->assertEquals('complete_type', $result->type);
        $this->assertEquals('complete_value', $result->value);
        $this->assertEquals('Complete Label', $result->label);
        $this->assertEquals(42, $result->display_order);
        $this->assertTrue($result->is_active);
        $this->assertEquals(['domain' => 'test', 'priority' => 'high'], $result->metadata);
        $this->assertEquals('#00FF00', $result->color_hex);
    }
}
