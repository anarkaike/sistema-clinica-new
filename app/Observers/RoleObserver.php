<?php

namespace App\Observers;

use App\Models\Role;
use App\Services\Cache\PermissionCacheService;

class RoleObserver
{
    /**
     * Handle the Role "created" event.
     */
    public function created(Role $role): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Handle the Role "updated" event.
     */
    public function updated(Role $role): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Handle the Role "deleted" event.
     */
    public function deleted(Role $role): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Invalida cache de permissões
     */
    protected function invalidatePermissionsCache(): void
    {
        app(PermissionCacheService::class)->forgetAllRoles();
    }
}
