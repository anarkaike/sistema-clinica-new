<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Services\TenantContext;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Http\Request;
use Tests\TestCase;

class TenantContextTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_from_request_uses_business_id_from_query(): void
    {
        $request = Request::create('/test', 'GET', ['business_id' => 123]);

        $context = TenantContext::fromRequest($request);

        $this->assertEquals(123, $context->businessId());
    }

    public function test_from_request_uses_business_id_from_header(): void
    {
        $request = Request::create('/test', 'GET');
        $request->headers->set('X-Business-Id', '456');

        $context = TenantContext::fromRequest($request);

        $this->assertEquals(456, $context->businessId());
    }

    public function test_from_request_uses_business_id_from_user_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
        ]);

        $request = Request::create('/test', 'GET');
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        $context = TenantContext::fromRequest($request);

        $this->assertEquals($business->business_id, $context->businessId());
    }

    public function test_from_request_uses_most_recent_membership_when_multiple(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();
        $role = Role::factory()->create();

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'role_id' => $role->role_id,
            'created_at' => now()->subDay(),
        ]);

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'role_id' => $role->role_id,
            'created_at' => now(),
        ]);

        $request = Request::create('/test', 'GET');
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        $context = TenantContext::fromRequest($request);

        $this->assertEquals($business2->business_id, $context->businessId());
    }

    public function test_from_request_returns_null_when_no_business_id_found(): void
    {
        $request = Request::create('/test', 'GET');

        $context = TenantContext::fromRequest($request);

        $this->assertNull($context->businessId());
    }

    public function test_business_id_returns_set_value(): void
    {
        $context = new TenantContext(789);

        $this->assertEquals(789, $context->businessId());
    }

    public function test_business_id_returns_null_when_not_set(): void
    {
        $context = new TenantContext(null);

        $this->assertNull($context->businessId());
    }

    public function test_query_param_takes_precedence_over_header(): void
    {
        $request = Request::create('/test', 'GET', ['business_id' => 111]);
        $request->headers->set('X-Business-Id', '222');

        $context = TenantContext::fromRequest($request);

        $this->assertEquals(111, $context->businessId());
    }

    public function test_header_takes_precedence_over_membership(): void
    {
        $fallbackBusiness = Business::factory()->create();
        $headerBusiness = Business::factory()->create();
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $fallbackBusiness->business_id,
            'role_id' => $role->role_id,
        ]);

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $headerBusiness->business_id,
            'role_id' => $role->role_id,
        ]);

        $request = Request::create('/test', 'GET');
        $request->headers->set('X-Business-Id', (string) $headerBusiness->business_id);
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        $context = TenantContext::fromRequest($request);

        $this->assertEquals($headerBusiness->business_id, $context->businessId());
    }
}
