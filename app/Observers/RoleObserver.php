<?php

namespace App\Observers;

use App\Models\Role;
use Illuminate\Support\Facades\Cache;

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
        // TODO: Implementar invalidação de cache de permissões
        // Cache::tags(['roles', 'permissions'])->flush();
    }
}
