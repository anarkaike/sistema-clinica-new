<?php

namespace Tests\Unit\Requests;

use App\Http\Requests\ApiKeyRequest;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class ApiKeyRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
    }

    public function test_store_rules_validates_required_fields(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->storeRules();

        $this->assertArrayHasKey('name', $rules);
        $this->assertStringContainsString('required', $rules['name']);
    }

    public function test_store_rules_validates_name_format(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->storeRules();

        $this->assertArrayHasKey('name', $rules);
        $this->assertStringContainsString('string', $rules['name']);
        $this->assertStringContainsString('max:120', $rules['name']);
    }

    public function test_update_rules_allows_optional_fields(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->updateRules();

        // Campos devem ser opcionais (sometimes)
        $this->assertArrayHasKey('business_id', $rules);
        $this->assertStringContainsString('sometimes', $rules['business_id']);

        $this->assertArrayHasKey('name', $rules);
        $this->assertStringContainsString('sometimes', $rules['name']);
    }

    public function test_update_rules_validates_business_id_when_provided(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->updateRules();

        $this->assertArrayHasKey('business_id', $rules);
        $this->assertStringContainsString('integer', $rules['business_id']);
        $this->assertStringContainsString('exists:businesses,business_id', $rules['business_id']);
    }

    public function test_update_rules_validates_scopes_as_array(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->updateRules();

        $this->assertArrayHasKey('scopes', $rules);
        $this->assertStringContainsString('array', $rules['scopes']);

        $this->assertArrayHasKey('scopes.*', $rules);
        $this->assertStringContainsString('string', $rules['scopes.*']);
    }

    public function test_update_rules_validates_expires_at_as_date(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->updateRules();

        $this->assertArrayHasKey('expires_at', $rules);
        $this->assertStringContainsString('date', $rules['expires_at']);
    }

    public function test_update_rules_validates_revoked_at_as_date(): void
    {
        $request = new ApiKeyRequest;
        $rules = $request->updateRules();

        $this->assertArrayHasKey('revoked_at', $rules);
        $this->assertStringContainsString('date', $rules['revoked_at']);
    }

    public function test_rejects_invalid_business_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $request = new ApiKeyRequest;
        $rules = array_merge($request->commonRules(), $request->updateRules());

        $validator = Validator::make([
            'business_id' => 99999, // Business inexistente
            'name' => 'Test',
        ], $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
    }

    public function test_rejects_name_too_long(): void
    {
        $request = new ApiKeyRequest;
        $rules = array_merge($request->commonRules(), $request->storeRules());

        $validator = Validator::make([
            'business_id' => 1,
            'name' => str_repeat('a', 121), // 121 caracteres (limite é 120)
        ], $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());
    }

    public function test_rejects_non_string_scopes(): void
    {
        $request = new ApiKeyRequest;
        $rules = array_merge($request->commonRules(), $request->updateRules());

        $validator = Validator::make([
            'business_id' => 1,
            'scopes' => ['read', 123], // Valor não-string
        ], $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('scopes.1', $validator->errors()->toArray());
    }
}
