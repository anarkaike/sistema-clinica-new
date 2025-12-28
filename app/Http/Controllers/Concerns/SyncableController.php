<?php

namespace App\Http\Controllers\Concerns;

use App\Repositories\RepositoryContracts\RepositoryRepositoryInterface;
use Illuminate\Repositories\Database\Eloquent\RepositoriesBuilder;
use Illuminate\Repositories\Support\RepositoriesCarbon;
use App\Repositories\Services\SyncService;
use Illuminate\Support\Carbon;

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
