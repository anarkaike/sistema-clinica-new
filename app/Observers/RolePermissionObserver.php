<?php

namespace App\Observers;

use App\Models\RolePermission;
use App\Services\Cache\PermissionCacheService;

class RolePermissionObserver
{
    /**
     * Handle the RolePermission "created" event.
     */
    public function created(RolePermission $rolePermission): void
    {
        $this->invalidatePermissionsCache($rolePermission->role_id);
    }

    /**
     * Handle the RolePermission "updated" event.
     */
    public function updated(RolePermission $rolePermission): void
    {
        $this->invalidatePermissionsCache($rolePermission->role_id);
    }

    /**
     * Handle the RolePermission "deleted" event.
     */
    public function deleted(RolePermission $rolePermission): void
    {
        $this->invalidatePermissionsCache($rolePermission->role_id);
    }

    /**
     * Invalida cache de permissões do role
     */
    protected function invalidatePermissionsCache(int $roleId): void
    {
        app(PermissionCacheService::class)->forgetRolePermissions($roleId);
    }
}
