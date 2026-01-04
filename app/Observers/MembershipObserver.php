<?php

namespace App\Observers;

use App\Events\ModelChanged;
use App\Models\Membership;
use App\Services\Cache\PermissionCacheService;
use App\Services\TenantContext;
use Illuminate\Support\Str;

class MembershipObserver
{
    /**
     * Handle the Membership "created" event.
     */
    public function created(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);

        // Disparar evento ModelChanged
        $this->dispatchModelChanged('created', $membership);
    }

    /**
     * Handle the Membership "updated" event.
     */
    public function updated(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);

        // Disparar evento ModelChanged
        $this->dispatchModelChanged('updated', $membership);
    }

    /**
     * Handle the Membership "deleted" event.
     */
    public function deleted(Membership $membership): void
    {
        // Invalidar cache de permissões do usuário
        $this->invalidateUserPermissionsCache($membership->user_id);

        // Disparar evento ModelChanged
        $this->dispatchModelChanged('deleted', $membership);
    }

    /**
     * Invalida cache de permissões do usuário
     */
    protected function invalidateUserPermissionsCache(int $userId): void
    {
        app(PermissionCacheService::class)->forgetUserPermissions($userId);
    }

    /**
     * Dispara evento ModelChanged
     */
    protected function dispatchModelChanged(string $action, Membership $membership): void
    {
        $req = request();
        $requestId = $req ? (string) ($req->header('X-Request-Id') ?: Str::uuid()->toString()) : null;
        $tenantId = null;
        if ($req) {
            $tenant = TenantContext::fromRequest($req);
            $tenantId = $tenant->businessId();
        }
        $userId = $req && $req->user() ? $req->user()->id : null;

        ModelChanged::dispatch(Membership::class, $action, $membership, $requestId, $tenantId, $userId);
    }
}
