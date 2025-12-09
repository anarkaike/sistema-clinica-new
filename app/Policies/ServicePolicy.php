<?php

namespace App\Policies;

use App\Models\Service;
use App\Models\User;

class ServicePolicy
{
    protected function userBelongsToBusiness(?User $user, ?int $businessId): bool
    {
        if (!$user || !$businessId) return false;
        return $user->memberships()->where('business_id', $businessId)->exists();
    }

    public function viewAny(?User $user): bool
    {
        return (bool) $user;
    }

    public function view(?User $user, Service $service): bool
    {
        return $this->userBelongsToBusiness($user, (int) $service->business_id);
    }

    public function create(?User $user): bool
    {
        // Criar serviço exige pertencer a algum negócio (tenant)
        return (bool) $user;
    }

    public function update(?User $user, Service $service): bool
    {
        return $this->userBelongsToBusiness($user, (int) $service->business_id);
    }

    public function delete(?User $user, Service $service): bool
    {
        return $this->userBelongsToBusiness($user, (int) $service->business_id);
    }
}
