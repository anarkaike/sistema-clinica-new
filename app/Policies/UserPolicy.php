<?php

namespace App\Policies;

use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;
use App\Services\TenantContext;

class UserPolicy
{
    use EnforcesTenantOwnership;

    protected function getBusinessId(): ?int
    {
        $ctx = TenantContext::fromRequest(request());
        $businessId = $ctx->businessId();

        return $businessId ? (int) $businessId : null;
    }

    protected function userHasMembershipInBusiness(User $user, ?int $businessId): bool
    {
        if (! $businessId) {
            return false;
        }

        return $user->memberships()
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->exists();
    }

    protected function modelHasMembershipInBusiness(User $model, ?int $businessId): bool
    {
        if (! $businessId) {
            return false;
        }

        return $model->memberships()
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->exists();
    }

    public function viewAny(User $user): bool
    {
        $businessId = $this->getBusinessId();

        return $this->userHasMembershipInBusiness($user, $businessId);
    }

    public function view(User $user, User $model): bool
    {
        $businessId = $this->getBusinessId();

        if (! $businessId) {
            return false;
        }

        // Verificar se o usuário que faz a requisição tem membership no business
        if (! $this->userHasMembershipInBusiness($user, $businessId)) {
            return false;
        }

        // Verificar se o usuário alvo tem membership no mesmo business
        return $this->modelHasMembershipInBusiness($model, $businessId);
    }

    public function create(User $user): bool
    {
        $businessId = $this->getBusinessId();

        return $this->userHasMembershipInBusiness($user, $businessId);
    }

    public function update(User $user, User $model): bool
    {
        $businessId = $this->getBusinessId();

        if (! $businessId) {
            return false;
        }

        // Verificar se o usuário que faz a requisição tem membership no business
        if (! $this->userHasMembershipInBusiness($user, $businessId)) {
            return false;
        }

        // Verificar se o usuário alvo tem membership no mesmo business
        return $this->modelHasMembershipInBusiness($model, $businessId);
    }

    public function delete(User $user, User $model): bool
    {
        $businessId = $this->getBusinessId();

        if (! $businessId) {
            return false;
        }

        // Verificar se o usuário que faz a requisição tem membership no business
        if (! $this->userHasMembershipInBusiness($user, $businessId)) {
            return false;
        }

        // Verificar se o usuário alvo tem membership no mesmo business
        return $this->modelHasMembershipInBusiness($model, $businessId);
    }
}
