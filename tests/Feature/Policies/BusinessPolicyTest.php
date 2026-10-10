<?php

namespace Tests\Feature\Policies;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessPolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_can_view_business_where_has_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);

        $this->actingAs($user);
        $this->assertTrue($user->can('view', $business));
    }

    public function test_user_cannot_view_business_without_membership(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
        ]);

        $this->actingAs($user);
        $this->assertFalse($user->can('view', $business2));
    }

    public function test_user_can_view_any_business_if_has_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);

        $this->actingAs($user);
        $this->assertTrue($user->can('viewAny', Business::class));
    }

    public function test_user_cannot_view_any_business_without_membership(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user);
        $this->assertFalse($user->can('viewAny', Business::class));
    }

    public function test_user_can_update_business_where_has_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);

        $this->actingAs($user);
        $this->assertTrue($user->can('update', $business));
    }

    public function test_user_cannot_update_business_without_membership(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
        ]);

        $this->actingAs($user);
        $this->assertFalse($user->can('update', $business2));
    }

    public function test_user_can_delete_business_where_has_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);

        $this->actingAs($user);
        $this->assertTrue($user->can('delete', $business));
    }

    public function test_user_cannot_delete_business_without_membership(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
        ]);

        $this->actingAs($user);
        $this->assertFalse($user->can('delete', $business2));
    }

    public function test_user_cannot_view_deleted_membership(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'deleted_at' => now(),
        ]);

        $this->actingAs($user);
        $this->assertFalse($user->can('view', $business));
    }
}
