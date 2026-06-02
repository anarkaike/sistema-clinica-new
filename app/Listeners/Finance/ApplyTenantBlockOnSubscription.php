<?php

namespace App\Listeners\Finance;

use App\Domain\Finance\Events\SubscriptionStatusChanged;
use App\Models\Business;
use Illuminate\Support\Facades\Log;

/**
 * Aplica/remove o bloqueio de acesso do tenant conforme o status da assinatura.
 *
 * - cancelled/paused → define businesses.blocked_at (suspende)
 * - authorized       → limpa businesses.blocked_at (reativa)
 *
 * O bloqueio é reversível e não destrói memberships; a checagem de acesso é
 * feita pelo middleware EnsureBusinessNotBlocked (opt-in).
 */
class ApplyTenantBlockOnSubscription
{
    public function handle(SubscriptionStatusChanged $event): void
    {
        $business = Business::find($event->businessId);
        if (! $business) {
            return;
        }

        if ($event->lapsed() && ! $business->isBlocked()) {
            $business->forceFill([
                'blocked_at' => now(),
                'blocked_reason' => 'subscription_'.$event->status,
            ])->save();

            Log::warning('[ApplyTenantBlockOnSubscription] Tenant bloqueado por assinatura', [
                'business_id' => $business->business_id,
                'status' => $event->status,
            ]);

            return;
        }

        if ($event->restored() && $business->isBlocked()) {
            $business->forceFill([
                'blocked_at' => null,
                'blocked_reason' => null,
            ])->save();

            Log::info('[ApplyTenantBlockOnSubscription] Tenant reativado', [
                'business_id' => $business->business_id,
            ]);
        }
    }
}
