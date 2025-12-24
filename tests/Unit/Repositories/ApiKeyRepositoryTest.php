<?php

namespace Tests\Unit\Repositories;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Repositories\ApiKeyRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiKeyRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected ApiKeyRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ApiKeyRepository();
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
}

