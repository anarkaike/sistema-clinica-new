<?php

namespace App\Observers;

use App\Models\Permission;
use Illuminate\Support\Facades\Cache;

class PermissionObserver
{
    /**
     * Handle the Permission "created" event.
     */
    public function created(Permission $permission): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Handle the Permission "updated" event.
     */
    public function updated(Permission $permission): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Handle the Permission "deleted" event.
     */
    public function deleted(Permission $permission): void
    {
        $this->invalidatePermissionsCache();
    }

    /**
     * Invalida cache de permissões
     */
    protected function invalidatePermissionsCache(): void
    {
        // TODO: Implementar invalidação de cache de permissões
        // Cache::tags(['permissions'])->flush();
    }
}
