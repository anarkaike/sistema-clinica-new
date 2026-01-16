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
            // Verificar se o business realmente existe antes de criar membership
            $businessExists = \App\Models\Business::where('business_id', $businessId)->exists();

            if ($businessExists) {
                $exists = Membership::query()
                    ->where('user_id', $user->id)
                    ->where('business_id', $businessId)
                    ->exists();
                if (! $exists) {
                    // Obter role admin padrão
                    $adminRole = \App\Models\Role::withTrashed()->where('slug', 'admin')->first();
                    
                    if (!$adminRole) {
                        $adminRole = \App\Models\Role::create([
                            'slug' => 'admin',
                            'role_name' => 'Administrador',
                        ]);
                    } elseif ($adminRole->trashed()) {
                         $adminRole->restore();
                    }

                    Membership::query()->create([
                        'user_id' => $user->id,
                        'business_id' => $businessId,
                        'role_id' => $adminRole->getKey(),
                        'status' => 'active',
                    ]);
                }
            }
        }
    }
}
