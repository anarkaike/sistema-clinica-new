<?php

namespace Tests\Feature\Finance;

use App\Domain\Finance\Events\SubscriptionStatusChanged;
use App\Listeners\Finance\ApplyTenantBlockOnSubscription;
use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class TenantBlockOnSubscriptionTest extends TestCase
{
    use RefreshesPostgresDatabase;

    private function listener(): ApplyTenantBlockOnSubscription
    {
        return new ApplyTenantBlockOnSubscription();
    }

    public function test_cancelled_subscription_blocks_tenant(): void
    {
        $business = Business::factory()->create(['blocked_at' => null]);

        $this->listener()->handle(new SubscriptionStatusChanged($business->business_id, 'cancelled'));

        $business->refresh();
        $this->assertTrue($business->isBlocked());
        $this->assertSame('subscription_cancelled', $business->blocked_reason);
    }

    public function test_paused_subscription_blocks_tenant(): void
    {
        $business = Business::factory()->create(['blocked_at' => null]);

        $this->listener()->handle(new SubscriptionStatusChanged($business->business_id, 'paused'));

        $this->assertTrue($business->refresh()->isBlocked());
    }

    public function test_authorized_subscription_restores_access(): void
    {
        $business = Business::factory()->create([
            'blocked_at' => now()->subDay(),
            'blocked_reason' => 'subscription_cancelled',
        ]);

        $this->listener()->handle(new SubscriptionStatusChanged($business->business_id, 'authorized'));

        $business->refresh();
        $this->assertFalse($business->isBlocked());
        $this->assertNull($business->blocked_reason);
    }
}
