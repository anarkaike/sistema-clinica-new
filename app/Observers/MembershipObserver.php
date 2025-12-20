<?php

namespace App\Observers;

use App\Models\Membership;
use Illuminate\Support\Facades\Cache;

class MembershipObserver
{
    /**
     * Handle the Membership "created" event.
     */
    public function created(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);
    }

    /**
     * Handle the Membership "updated" event.
     */
    public function updated(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);
    }

    /**
     * Handle the Membership "deleted" event.
     */
    public function deleted(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);
    }

    /**
     * Invalida cache de permissões do usuário
     */
    protected function invalidateUserPermissionsCache(int $userId): void
    {
        // TODO: Implementar invalidação de cache de permissões
        // Cache::forget("user_permissions_{$userId}");
    }
}
