<?php

namespace App\Http\Controllers\Concerns;

use App\Services\SyncService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use App\Services\TenantContext;

trait SyncableController
{
    protected SyncService $syncService;

    public function __construct(SyncService $syncService)
    {
        $this->syncService = $syncService;
    }

    protected function performSync(string $modelClass, int $businessId, $since, array $excludeIds, array $deletedSelect, ?string $resourceClass = null)
    {
        return $this->syncService->performSync($modelClass, $businessId, $since, $excludeIds, $deletedSelect, $resourceClass);
    }
}
