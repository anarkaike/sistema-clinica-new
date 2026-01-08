<?php

namespace Tests\Unit\Resources;

use App\Http\Resources\ApiKeyCollection;
use App\Http\Resources\ApiKeyResource;
use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ApiKeyCollectionTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_collection_uses_api_key_resource(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $collection = new ApiKeyCollection([$apiKey]);
        $data = $collection->toArray(request());

        $this->assertIsArray($data);
        // ResourceCollection retorna array direto, não com chave 'data'
        $this->assertCount(1, $data);
        $this->assertArrayHasKey(0, $data);
    }

    public function test_collection_serializes_multiple_api_keys(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKeys = ApiKey::factory()->count(5)->create([
            'business_id' => $business->business_id,
        ]);

        $collection = new ApiKeyCollection($apiKeys);
        $data = $collection->toArray(request());

        $this->assertIsArray($data);
        // ResourceCollection retorna array direto
        $this->assertCount(5, $data);
    }

    public function test_collection_handles_empty_collection(): void
    {
        $collection = new ApiKeyCollection([]);
        $data = $collection->toArray(request());

        $this->assertIsArray($data);
        // ResourceCollection retorna array direto, vazio se não houver itens
        $this->assertEmpty($data);
    }

    public function test_collection_preserves_resource_structure(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'last_four' => 'TEST',
        ]);

        $collection = new ApiKeyCollection([$apiKey]);
        $data = $collection->toArray(request());

        $firstItem = $data[0];
        $this->assertArrayHasKey('id', $firstItem);
        $this->assertArrayHasKey('name', $firstItem);
        $this->assertArrayHasKey('last_four', $firstItem);
        $this->assertArrayHasKey('business_id', $firstItem);
        $this->assertEquals('Test Key', $firstItem['name']);
        $this->assertEquals('TEST', $firstItem['last_four']);
    }

    public function test_collection_uses_correct_resource_class(): void
    {
        $reflection = new \ReflectionClass(ApiKeyCollection::class);
        $property = $reflection->getProperty('collects');
        $property->setAccessible(true);

        $this->assertEquals(ApiKeyResource::class, $property->getValue(new ApiKeyCollection([])));
    }

    public function test_collection_serializes_with_different_api_key_states(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Active Key',
            'revoked_at' => null,
        ]);

        $apiKey2 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Revoked Key',
            'revoked_at' => now(),
        ]);

        $apiKey3 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Expired Key',
            'expires_at' => now()->subDay(),
        ]);

        $collection = new ApiKeyCollection([$apiKey1, $apiKey2, $apiKey3]);
        $data = $collection->toArray(request());

        $this->assertCount(3, $data);
        $this->assertEquals('Active Key', $data[0]['name']);
        $this->assertEquals('Revoked Key', $data[1]['name']);
        $this->assertEquals('Expired Key', $data[2]['name']);
    }

    public function test_collection_handles_large_collection(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKeys = ApiKey::factory()->count(50)->create([
            'business_id' => $business->business_id,
        ]);

        $collection = new ApiKeyCollection($apiKeys);
        $data = $collection->toArray(request());

        $this->assertCount(50, $data);
        foreach ($data as $item) {
            $this->assertArrayHasKey('id', $item);
            $this->assertArrayHasKey('name', $item);
            $this->assertArrayHasKey('business_id', $item);
        }
    }

    public function test_collection_maintains_order(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'First',
        ]);

        $apiKey2 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Second',
        ]);

        $apiKey3 = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Third',
        ]);

        $collection = new ApiKeyCollection([$apiKey1, $apiKey2, $apiKey3]);
        $data = $collection->toArray(request());

        $this->assertEquals('First', $data[0]['name']);
        $this->assertEquals('Second', $data[1]['name']);
        $this->assertEquals('Third', $data[2]['name']);
    }
}
