<?php

namespace Tests\Feature\Policies;

use App\Models\Business;
use App\Models\Doc;
use App\Models\Membership;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class DocPolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_can_view_doc_with_public_link(): void
    {
        $doc = Doc::factory()->create([
            'visibility_level' => 'public_link',
        ]);
        $user = User::factory()->create();

        $this->actingAs($user);
        $this->assertTrue($user->can('view', $doc));
    }

    public function test_user_can_view_global_doc(): void
    {
        $doc = Doc::factory()->create([
            'is_global' => true,
            'visibility_level' => 'public_link',
        ]);
        $user = User::factory()->create();

        $this->actingAs($user);
        $this->assertTrue($user->can('view', $doc));
    }

    public function test_user_can_view_doc_in_own_business(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business->business_id,
            'visibility_level' => 'private',
            'owner_id' => $user->id,
        ]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business->business_id);
        $this->assertTrue($user->can('view', $doc));
    }

    public function test_user_cannot_view_doc_in_different_business(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business2->business_id,
            'visibility_level' => 'private',
            'owner_id' => $user->id,
        ]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business1->business_id);
        $this->assertFalse($user->can('view', $doc));
    }

    public function test_owner_can_update_doc(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business->business_id,
            'owner_id' => $user->id,
        ]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business->business_id);
        $this->assertTrue($user->can('update', $doc));
    }

    public function test_non_owner_cannot_update_doc(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business->business_id);
        $this->assertFalse($user->can('update', $doc));
    }

    public function test_owner_can_delete_doc(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business->business_id,
            'owner_id' => $user->id,
        ]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business->business_id);
        $this->assertTrue($user->can('delete', $doc));
    }

    public function test_non_owner_cannot_delete_doc(): void
    {
        $business = Business::factory()->create();
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $business->business_id,
        ]);
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $business->business_id,
        ]);
        $doc = Doc::factory()->create([
            'business_id' => $business->business_id,
            'owner_id' => $user1->id,
        ]);

        $this->actingAs($user2);
        request()->headers->set('X-Business-Id', (string) $business->business_id);
        $this->assertFalse($user2->can('delete', $doc));
    }

    public function test_non_public_doc_without_a_tenant_context_is_not_accessible(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        foreach (['unit', 'business'] as $visibility) {
            $doc = Doc::factory()->create(['visibility_level' => $visibility]);
            $this->assertFalse($doc->isAccessibleBy($user->id));
            $this->assertFalse($user->can('view', $doc));
        }
    }
}
