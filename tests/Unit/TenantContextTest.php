<?php

namespace Tests\Unit;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use App\Services\TenantContext;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Http\Request;
use Tests\TestCase;

class TenantContextTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_prefers_query_business_id_over_header_and_membership()
    {
        $user = User::factory()->create();
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = \App\Models\Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $req = Request::create('/api/ping', 'GET', ['business_id' => $business->business_id]);
        $req->headers->set('X-Business-Id', (string) ($business->business_id + 1));
        $req->setUserResolver(fn () => $user);

        $ctx = TenantContext::fromRequest($req);
        $this->assertSame($business->business_id, $ctx->businessId());
    }

    public function test_uses_header_when_query_absent()
    {
        $user = User::factory()->create();
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = \App\Models\Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $req = Request::create('/api/ping', 'GET');
        $req->headers->set('X-Business-Id', (string) $business->business_id);
        $req->setUserResolver(fn () => $user);

        $ctx = TenantContext::fromRequest($req);
        $this->assertSame($business->business_id, $ctx->businessId());
    }

    public function test_falls_back_to_membership_when_no_query_or_header()
    {
        $user = User::factory()->create();
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = \App\Models\Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $req = Request::create('/api/ping', 'GET');
        $req->setUserResolver(fn () => $user);

        $ctx = TenantContext::fromRequest($req);
        $this->assertSame($business->business_id, $ctx->businessId());
    }

    public function test_returns_null_when_no_source_available()
    {
        $req = Request::create('/api/ping', 'GET');
        $ctx = TenantContext::fromRequest($req);
        $this->assertNull($ctx->businessId());
    }
}
