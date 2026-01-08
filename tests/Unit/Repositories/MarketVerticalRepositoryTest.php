<?php

namespace Tests\Unit\Repositories;

use App\Models\MarketVertical;
use App\Repositories\MarketVerticalRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class MarketVerticalRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected MarketVerticalRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new MarketVerticalRepository;
    }

    protected function createMarketVertical(array $attributes = []): MarketVertical
    {
        return MarketVertical::factory()->create(array_merge([
            'key' => 'test-'.uniqid().'_'.time(),
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createMarketVertical();
        $this->createMarketVertical();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_market_vertical_when_exists(): void
    {
        $marketVertical = $this->createMarketVertical();

        $result = $this->repository->find($marketVertical->market_vertical_id);

        $this->assertInstanceOf(MarketVertical::class, $result);
        $this->assertEquals($marketVertical->market_vertical_id, $result->market_vertical_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_market_vertical(): void
    {
        $uniqueKey = 'test-create-'.uniqid().'_'.time();
        $data = [
            'name' => 'Test Market Vertical',
            'key' => $uniqueKey,
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(MarketVertical::class, $result);
        $this->assertEquals('Test Market Vertical', $result->name);
        $this->assertEquals($uniqueKey, $result->key);
        $this->assertTrue($result->is_active);
        $this->assertDatabaseHas('market_verticals', [
            'market_vertical_id' => $result->market_vertical_id,
            'key' => $uniqueKey,
        ]);
    }

    public function test_update_modifies_existing_market_vertical(): void
    {
        $marketVertical = $this->createMarketVertical(['is_active' => true]);

        $result = $this->repository->update($marketVertical->market_vertical_id, [
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $marketVertical->refresh();
        $this->assertFalse($marketVertical->is_active);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['name' => 'Test']);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_market_vertical(): void
    {
        $marketVertical = $this->createMarketVertical();

        $result = $this->repository->delete($marketVertical->market_vertical_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('market_verticals', [
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_all_returns_empty_when_no_market_verticals(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_find_handles_string_id(): void
    {
        $marketVertical = $this->createMarketVertical();

        $result = $this->repository->find((string) $marketVertical->market_vertical_id);

        $this->assertInstanceOf(MarketVertical::class, $result);
        $this->assertEquals($marketVertical->market_vertical_id, $result->market_vertical_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $marketVertical = $this->createMarketVertical([
            'name' => 'Original Name',
            'is_active' => true,
        ]);

        $result = $this->repository->update($marketVertical->market_vertical_id, [
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $marketVertical->refresh();
        $this->assertEquals('Original Name', $marketVertical->name); // Preservado
        $this->assertFalse($marketVertical->is_active);
    }

    public function test_all_respects_pagination(): void
    {
        for ($i = 0; $i < 30; $i++) {
            $this->createMarketVertical(['key' => 'test-'.$i.'-'.uniqid()]);
        }

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_create_handles_unique_key_constraint(): void
    {
        $uniqueKey = 'unique-key-'.uniqid().'_'.time();
        $data = [
            'name' => 'Test',
            'key' => $uniqueKey,
            'is_active' => true,
        ];

        $result1 = $this->repository->create($data);
        $this->assertEquals($uniqueKey, $result1->key);

        // Tentar criar com mesma key deve falhar
        $this->expectException(\Illuminate\Database\QueryException::class);
        $this->repository->create($data);
    }

    public function test_create_handles_different_keys(): void
    {
        $key1 = 'key-1-'.uniqid().'_'.time();
        $key2 = 'key-2-'.uniqid().'_'.time();

        $result1 = $this->repository->create([
            'name' => 'Test 1',
            'key' => $key1,
            'is_active' => true,
        ]);

        $result2 = $this->repository->create([
            'name' => 'Test 2',
            'key' => $key2,
            'is_active' => true,
        ]);

        $this->assertNotEquals($result1->market_vertical_id, $result2->market_vertical_id);
        $this->assertEquals($key1, $result1->key);
        $this->assertEquals($key2, $result2->key);
    }

    public function test_create_handles_boolean_is_active(): void
    {
        $uniqueKey = 'test-active-'.uniqid().'_'.time();
        $data = [
            'name' => 'Active Market',
            'key' => $uniqueKey,
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertTrue($result->is_active);
        $this->assertIsBool($result->is_active);
    }

    public function test_update_can_activate_and_deactivate(): void
    {
        $marketVertical = $this->createMarketVertical(['is_active' => true]);

        $result = $this->repository->update($marketVertical->market_vertical_id, [
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $marketVertical->refresh();
        $this->assertFalse($marketVertical->is_active);

        $result = $this->repository->update($marketVertical->market_vertical_id, [
            'is_active' => true,
        ]);

        $this->assertTrue($result);
        $marketVertical->refresh();
        $this->assertTrue($marketVertical->is_active);
    }

    public function test_find_handles_numeric_string_id(): void
    {
        $marketVertical = $this->createMarketVertical();

        $result = $this->repository->find((string) $marketVertical->market_vertical_id);

        $this->assertInstanceOf(MarketVertical::class, $result);
        $this->assertEquals($marketVertical->market_vertical_id, $result->market_vertical_id);
    }
}
