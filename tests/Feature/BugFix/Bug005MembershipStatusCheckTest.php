<?php

namespace Tests\Feature\BugFix;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class Bug005MembershipStatusCheckTest extends TestCase
{
    use RefreshDatabase;

    public function test_membership_for_business_rejects_inactive_status(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'inactive',
        ]);

        $membership = $user->membershipForBusiness($business->business_id);

        $this->assertNull($membership);
    }

    public function test_membership_for_business_rejects_pending_status(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'pending',
        ]);

        $membership = $user->membershipForBusiness($business->business_id);

        $this->assertNull($membership);
    }

    public function test_membership_for_business_rejects_suspended_status(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'suspended',
        ]);

        $membership = $user->membershipForBusiness($business->business_id);

        $this->assertNull($membership);
    }

    public function test_membership_for_business_accepts_active_status(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        $activeMembership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);

        $membership = $user->membershipForBusiness($business->business_id);

        $this->assertNotNull($membership);
        $this->assertEquals($activeMembership->membership_id, $membership->membership_id);
    }

    public function test_role_in_business_returns_role_only_for_active_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'inactive',
        ]);

        $role = $user->roleInBusiness($business->business_id);

        $this->assertNull($role);
    }
}
