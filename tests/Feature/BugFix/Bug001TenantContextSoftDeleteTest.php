<?php

namespace Tests\Feature\BugFix;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use App\Services\TenantContext;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Tests\TestCase;

class Bug001TenantContextSoftDeleteTest extends TestCase
{
    use RefreshDatabase;

    public function test_tenant_context_rejects_soft_deleted_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        $membership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);

        $membership->delete();

        $request = new Request();
        $request->setUserResolver(fn () => $user);
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $context = TenantContext::fromRequest($request);

        $this->assertNull($context->businessId());
    }

    public function test_tenant_context_accepts_active_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);

        $request = new Request();
        $request->setUserResolver(fn () => $user);
        $request->headers->set('X-Business-Id', (string) $business->business_id);

        $context = TenantContext::fromRequest($request);

        $this->assertEquals($business->business_id, $context->businessId());
    }

    public function test_tenant_context_uses_notdeleted_scope_in_fallback(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'status' => 'active',
        ])->delete();

        $membership2 = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'status' => 'active',
        ]);

        $request = new Request();
        $request->setUserResolver(fn () => $user);

        $context = TenantContext::fromRequest($request);

        $this->assertEquals($business2->business_id, $context->businessId());
    }
}
