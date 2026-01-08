<?php

namespace Tests\Unit\Repositories;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Repositories\ApiKeyRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ApiKeyRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ApiKeyRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ApiKeyRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        ApiKey::factory()->count(5)->create([
            'business_id' => $business->business_id,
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
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $result = $this->repository->find($apiKey->api_key_id);

        $this->assertInstanceOf(ApiKey::class, $result);
        $this->assertEquals($apiKey->api_key_id, $result->api_key_id);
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
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Nova Chave API',
            'secret_hash' => bcrypt('secret-key'),
            'last_four' => '1234',
            'scopes' => ['read', 'write'],
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ApiKey::class, $result);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $result->api_key_id,
            'name' => 'Nova Chave API',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
        ]);

        $result = $this->repository->update($apiKey->api_key_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_delete_removes_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $result = $this->repository->delete($apiKey->api_key_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_all_returns_empty_when_no_records(): void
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
        ApiKey::factory()->count(25)->create([
            'business_id' => $business->business_id,
        ]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(25, $result->total());
        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_update_with_partial_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
            'scopes' => ['read'],
        ]);

        $result = $this->repository->update($apiKey->api_key_id, [
            'scopes' => ['read', 'write', 'delete'],
        ]);

        $this->assertTrue($result);
        $apiKey->refresh();
        $this->assertEquals(['read', 'write', 'delete'], $apiKey->scopes);
        $this->assertEquals('Nome Original', $apiKey->name); // Nome não foi alterado
    }

    public function test_update_with_null_values(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'expires_at' => now()->addYear(),
            'revoked_at' => null,
        ]);

        $result = $this->repository->update($apiKey->api_key_id, [
            'expires_at' => null,
            'revoked_at' => now(),
        ]);

        $this->assertTrue($result);
        $apiKey->refresh();
        $this->assertNull($apiKey->expires_at);
        $this->assertNotNull($apiKey->revoked_at);
    }

    public function test_create_with_minimal_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Chave Mínima',
            'secret_hash' => bcrypt('secret'),
            'last_four' => '1234',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ApiKey::class, $result);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $result->api_key_id,
            'name' => 'Chave Mínima',
        ]);
        $this->assertNull($result->scopes);
    }

    public function test_create_with_all_fields(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $expiresAt = now()->addYear();
        $revokedAt = null;
        $lastUsedAt = now()->subDay();
        $data = [
            'business_id' => $business->business_id,
            'name' => 'Chave Completa',
            'secret_hash' => bcrypt('secret-key'),
            'last_four' => 'ABCD',
            'scopes' => ['read', 'write', 'delete'],
            'expires_at' => $expiresAt,
            'revoked_at' => $revokedAt,
            'last_used_at' => $lastUsedAt,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ApiKey::class, $result);
        $this->assertEquals('Chave Completa', $result->name);
        $this->assertEquals(['read', 'write', 'delete'], $result->scopes);
        $this->assertEquals($expiresAt->format('Y-m-d H:i:s'), $result->expires_at->format('Y-m-d H:i:s'));
        $this->assertNull($result->revoked_at);
        $this->assertNotNull($result->last_used_at);
    }

    public function test_find_with_deleted_record_returns_null(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $apiKeyId = $apiKey->api_key_id;
        $apiKey->delete();

        $result = $this->repository->find($apiKeyId);

        // Repository padrão não inclui soft deleted por padrão
        $this->assertNull($result);
    }

    public function test_update_multiple_fields_simultaneously(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
            'scopes' => ['read'],
            'expires_at' => null,
        ]);

        $result = $this->repository->update($apiKey->api_key_id, [
            'name' => 'Nome Atualizado',
            'scopes' => ['read', 'write'],
            'expires_at' => now()->addYear(),
        ]);

        $this->assertTrue($result);
        $apiKey->refresh();
        $this->assertEquals('Nome Atualizado', $apiKey->name);
        $this->assertEquals(['read', 'write'], $apiKey->scopes);
        $this->assertNotNull($apiKey->expires_at);
    }
}
