<?php

namespace Tests\Feature\Policies;

use App\Models\MarketVertical;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class MarketVerticalPolicyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_any_user_can_view_market_verticals(): void
    {
        $user = User::factory()->create();
        $mv = MarketVertical::factory()->create();

        $this->actingAs($user);
        $this->assertTrue($user->can('view', $mv));
    }

    public function test_unauthenticated_user_can_view_market_verticals(): void
    {
        $mv = MarketVertical::factory()->create();

        // No user, calling on null/guest
        $this->assertTrue((new \App\Policies\MarketVerticalPolicy)->view(null, $mv));
    }

    public function test_any_user_can_view_any_market_vertical(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user);
        $this->assertTrue($user->can('viewAny', MarketVertical::class));
    }

    public function test_authenticated_user_can_create(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user);
        // Note: Actually returning true for all authenticated users
        // This should be controlled via roles/permissions
        $this->assertTrue($user->can('create', MarketVertical::class));
    }

    public function test_authenticated_user_can_update(): void
    {
        $user = User::factory()->create();
        $mv = MarketVertical::factory()->create();

        $this->actingAs($user);
        // Note: Actually returning true for all authenticated users
        // This should be controlled via roles/permissions
        $this->assertTrue($user->can('update', $mv));
    }

    public function test_authenticated_user_can_delete(): void
    {
        $user = User::factory()->create();
        $mv = MarketVertical::factory()->create();

        $this->actingAs($user);
        // Note: Actually returning true for all authenticated users
        // This should be controlled via roles/permissions
        $this->assertTrue($user->can('delete', $mv));
    }
}
