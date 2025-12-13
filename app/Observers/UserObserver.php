<?php

namespace App\Observers;

use App\Models\Membership;
use App\Models\User;
use App\Services\TenantContext;

class UserObserver
{
    public function created(User $user): void
    {
        $req = request();
        $businessId = null;
        if ($req) {
            $businessId = (int) ($req->input('business_id') ?: 0);
            if (! $businessId) {
                $ctx = TenantContext::fromRequest($req);
                $businessId = (int) ($ctx->businessId() ?: 0);
            }
        }
        if ($businessId) {
            $exists = Membership::query()
                ->where('user_id', $user->id)
                ->where('business_id', $businessId)
                ->exists();
            if (! $exists) {
                Membership::query()->create([
                    'user_id' => $user->id,
                    'business_id' => $businessId,
                ]);
            }
        }
    }
}
