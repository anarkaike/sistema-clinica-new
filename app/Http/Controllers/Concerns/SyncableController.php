<?php

namespace App\Http\Controllers\Concerns;

use App\Services\SyncService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use App\Services\TenantContext;

trait SyncableController
{
    /**
     * @return SyncService
     */
    protected function getSyncService(): SyncService
    {
        return app(SyncService::class);
    }

    protected function performSync(string $modelClass, int $businessId, $since, array $excludeIds, array $deletedSelect, ?string $resourceClass = null)
    {
        return $this->getSyncService()->performSync($modelClass, $businessId, $since, $excludeIds, $deletedSelect, $resourceClass);
    }
}
