<?php

namespace Tests\Unit\Resources;

use App\Http\Resources\ApiKeyResource;
use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

class ApiKeyResourceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_serializes_all_fields_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'last_four' => 'ABCD',
            'scopes' => ['read', 'write'],
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertEquals($apiKey->api_key_id, $data['id']);
        $this->assertEquals($business->business_id, $data['business_id']);
        $this->assertEquals('Test Key', $data['name']);
        $this->assertEquals('ABCD', $data['last_four']);
        $this->assertEquals(['read', 'write'], $data['scopes']);
        $this->assertArrayHasKey('last_used_at', $data);
        $this->assertArrayHasKey('expires_at', $data);
        $this->assertArrayHasKey('revoked_at', $data);
        $this->assertArrayHasKey('created_at', $data);
        $this->assertArrayHasKey('updated_at', $data);
    }

    public function test_includes_secret_when_decryption_succeeds(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $secret = 'test-secret-key-12345';
        $encrypted = Crypt::encryptString($secret);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $encrypted,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayHasKey('secret', $data);
        $this->assertEquals($secret, $data['secret']);
    }

    public function test_does_not_include_secret_when_decryption_fails(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        // Hash inválido que causará falha na descriptografia
        $invalidHash = bcrypt('old-secret');

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $invalidHash,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayNotHasKey('secret', $data);
    }

    public function test_normalizes_api_key_id_to_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayHasKey('id', $data);
        $this->assertEquals($apiKey->api_key_id, $data['id']);
        $this->assertArrayNotHasKey('api_key_id', $data);
    }

    public function test_formats_timestamps_as_iso8601(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $expiresAt = now()->addYear();

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'expires_at' => $expiresAt,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayHasKey('expires_at', $data);
        $this->assertIsString($data['expires_at']);
        $this->assertEquals($expiresAt->toIso8601String(), $data['expires_at']);
    }

    public function test_handles_null_values_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'last_used_at' => null,
            'expires_at' => null,
            'revoked_at' => null,
            'scopes' => null,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertNull($data['last_used_at']);
        $this->assertNull($data['expires_at']);
        $this->assertNull($data['revoked_at']);
        $this->assertNull($data['scopes']);
    }

    public function test_serializes_empty_scopes_array(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'scopes' => [],
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertIsArray($data['scopes']);
        $this->assertEmpty($data['scopes']);
    }

    public function test_serializes_large_scopes_array(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $largeScopes = array_fill(0, 20, 'scope:test');

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'scopes' => $largeScopes,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertIsArray($data['scopes']);
        $this->assertCount(20, $data['scopes']);
    }

    public function test_formats_all_timestamps_as_iso8601(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $lastUsed = now()->subDay();
        $expires = now()->addYear();
        $revoked = now();

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'last_used_at' => $lastUsed,
            'expires_at' => $expires,
            'revoked_at' => $revoked,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertEquals($lastUsed->toIso8601String(), $data['last_used_at']);
        $this->assertEquals($expires->toIso8601String(), $data['expires_at']);
        $this->assertEquals($revoked->toIso8601String(), $data['revoked_at']);
        $this->assertEquals($apiKey->created_at->toIso8601String(), $data['created_at']);
        $this->assertEquals($apiKey->updated_at->toIso8601String(), $data['updated_at']);
    }

    public function test_includes_secret_only_when_decryption_succeeds(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $secret = 'valid-secret-12345';
        $encrypted = Crypt::encryptString($secret);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $encrypted,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayHasKey('secret', $data);
        $this->assertEquals($secret, $data['secret']);
        $this->assertIsString($data['secret']);
    }

    public function test_does_not_include_secret_when_hash_is_empty(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Simular secret_hash vazio usando reflection
        $reflection = new \ReflectionClass($apiKey);
        $property = $reflection->getProperty('attributes');
        $property->setAccessible(true);
        $attributes = $property->getValue($apiKey);
        $attributes['secret_hash'] = '';
        $property->setValue($apiKey, $attributes);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayNotHasKey('secret', $data);
    }

    public function test_does_not_include_secret_when_decryption_throws_exception(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        // Hash que causará exceção ao descriptografar
        $invalidHash = 'completely-invalid-hash-format';

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'secret_hash' => $invalidHash,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertArrayNotHasKey('secret', $data);
    }

    public function test_id_normalization_works_with_different_primary_keys(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        // Deve sempre usar 'id' independente da primary key do modelo
        $this->assertArrayHasKey('id', $data);
        $this->assertEquals($apiKey->api_key_id, $data['id']);
    }

    public function test_serializes_revoked_key_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $revokedAt = now();

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'revoked_at' => $revokedAt,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertNotNull($data['revoked_at']);
        $this->assertEquals($revokedAt->toIso8601String(), $data['revoked_at']);
    }

    public function test_serializes_expired_key_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $expiresAt = now()->subDay(); // Expirou ontem

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'expires_at' => $expiresAt,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertNotNull($data['expires_at']);
        $this->assertEquals($expiresAt->toIso8601String(), $data['expires_at']);
    }

    public function test_serializes_key_with_last_used_at(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $lastUsed = now()->subHour();

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'last_used_at' => $lastUsed,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertNotNull($data['last_used_at']);
        $this->assertEquals($lastUsed->toIso8601String(), $data['last_used_at']);
    }

    public function test_resource_works_with_collection(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKeys = ApiKey::factory()->count(3)->create([
            'business_id' => $business->business_id,
        ]);

        $collection = ApiKeyResource::collection($apiKeys);
        $data = $collection->toArray(request());

        $this->assertCount(3, $data);
        foreach ($data as $item) {
            $this->assertArrayHasKey('id', $item);
            $this->assertArrayHasKey('name', $item);
            $this->assertArrayHasKey('business_id', $item);
        }
    }

    public function test_resource_preserves_all_original_attributes(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'last_four' => 'TEST',
            'scopes' => ['read', 'write'],
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        // Verifica que todos os campos principais estão presentes
        $expectedKeys = ['id', 'business_id', 'name', 'last_four', 'scopes', 'last_used_at', 'expires_at', 'revoked_at', 'created_at', 'updated_at'];
        foreach ($expectedKeys as $key) {
            $this->assertArrayHasKey($key, $data, "Campo {$key} deve estar presente na serialização");
        }
    }

    public function test_resource_handles_special_characters_in_name(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Chave API - Teste (2025)',
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertEquals('Chave API - Teste (2025)', $data['name']);
    }

    public function test_resource_handles_unicode_in_name(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Chave API com ção e ã',
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertEquals('Chave API com ção e ã', $data['name']);
    }

    public function test_resource_handles_max_length_name(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $longName = str_repeat('a', 120); // Máximo permitido

        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => $longName,
        ]);

        $resource = new ApiKeyResource($apiKey);
        $data = $resource->toArray(request());

        $this->assertEquals($longName, $data['name']);
        $this->assertEquals(120, strlen($data['name']));
    }
}
