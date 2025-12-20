<?php

namespace App\Policies;

use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;
use App\Services\TenantContext;

class UserPolicy
{
    use EnforcesTenantOwnership;

    public function view(User $user, User $model): bool
    {
        $ctx = TenantContext::fromRequest(request());
        $businessId = $ctx->businessId();
        
        if (!$businessId) {
            return false;
        }
        
        // Verificar se o usuário que faz a requisição tem membership no business
        $userHasMembership = $user->memberships()
            ->where('business_id', $businessId)
            ->exists();
            
        if (!$userHasMembership) {
            return false;
        }
        
        // Verificar se o usuário alvo tem membership no mesmo business
        return $model->memberships()
            ->where('business_id', $businessId)
            ->exists();
    }
}
