<?php

namespace Tests\Unit\Resources;

use App\Http\Resources\ApiKeyResource;
use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

class ApiKeyResourceTest extends TestCase
{
    use RefreshDatabase;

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
}
