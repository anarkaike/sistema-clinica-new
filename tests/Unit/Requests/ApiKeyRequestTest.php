<?php

namespace Tests\Unit\Requests;

use App\Http\Requests\ApiKeyRequest;
use App\Models\Business;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class ApiKeyRequestTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Mock the authenticated user and business for tenant-aware validation
        $this->actingAs(User::factory()->create());
    }

    #[Test]
    public function it_has_correct_authorization_rules()
    {
        $request = new ApiKeyRequest();
        $this->assertTrue($request->authorize());
    }

    #[Test]
    public function it_validates_required_fields_for_store()
    {
        $business = Business::factory()->create();
        $request = new ApiKeyRequest();
        $storeRules = array_merge($request->commonRules(), $request->storeRules());

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read', 'write'],
        ];

        $validator = Validator::make($data, $storeRules);
        $this->assertTrue($validator->passes());

        // Test missing name
        $dataWithoutName = $data;
        unset($dataWithoutName['name']);
        $validator = Validator::make($dataWithoutName, $storeRules);
        $this->assertFalse($validator->passes());
        $this->assertArrayHasKey('name', $validator->errors()->toArray());

        // Test missing business_id (required in commonRules)
        $dataWithoutBusinessId = $data;
        unset($dataWithoutBusinessId['business_id']);
        $validator = Validator::make($dataWithoutBusinessId, $storeRules);
        $this->assertFalse($validator->passes());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());

        // Test missing scopes (nullable in commonRules, so should pass)
        $dataWithoutScopes = $data;
        unset($dataWithoutScopes['scopes']);
        $validator = Validator::make($dataWithoutScopes, $storeRules);
        $this->assertTrue($validator->passes());
    }

    #[Test]
    public function it_validates_scopes_as_array_for_update()
    {
        $business = Business::factory()->create();
        $request = new ApiKeyRequest();
        $updateRules = array_merge($request->commonRules(), $request->updateRules());

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => 'not-an-array',
        ];

        $validator = Validator::make($data, $updateRules);
        $this->assertFalse($validator->passes());
        $this->assertArrayHasKey('scopes', $validator->errors()->toArray());
    }

    #[Test]
    public function it_validates_expires_at_as_date_for_update()
    {
        $business = Business::factory()->create();
        $request = new ApiKeyRequest();
        $updateRules = array_merge($request->commonRules(), $request->updateRules());

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read'],
            'expires_at' => 'invalid-date',
        ];

        $validator = Validator::make($data, $updateRules);
        $this->assertFalse($validator->passes());
        $this->assertArrayHasKey('expires_at', $validator->errors()->toArray());

        $data['expires_at'] = now()->addDay()->toIso8601String();
        $validator = Validator::make($data, $updateRules);
        $this->assertTrue($validator->passes());
    }

    #[Test]
    public function it_validates_revoked_at_as_date_for_update()
    {
        $business = Business::factory()->create();
        $request = new ApiKeyRequest();
        $updateRules = array_merge($request->commonRules(), $request->updateRules());

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'scopes' => ['read'],
            'revoked_at' => 'invalid-date',
        ];

        $validator = Validator::make($data, $updateRules);
        $this->assertFalse($validator->passes());
        $this->assertArrayHasKey('revoked_at', $validator->errors()->toArray());

        $data['revoked_at'] = now()->toIso8601String();
        $validator = Validator::make($data, $updateRules);
        $this->assertTrue($validator->passes());
    }
}
