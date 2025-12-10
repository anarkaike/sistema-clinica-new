<?php

namespace App\Http\Controllers\Concerns;

use Illuminate\Support\Carbon;

trait SyncableController
{
    protected function performSync(string $modelClass, int $businessId, $since, array $excludeIds, array $deletedSelect, ?string $resourceClass = null)
    {
        $changedQuery = $modelClass::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);

        $deletedQuery = $modelClass::query()
            ->select($deletedSelect)
            ->forBusiness($businessId)
            ->onlyDeleted()
            ->when($since, function ($q) use ($modelClass, $since) {
                $table = (new $modelClass)->getTable();
                $q->where($table.'.deleted_at', '>=', $since);
            });

        $changed = $resourceClass
            ? $resourceClass::collection($changedQuery->get())
            : $changedQuery->get();

        return response()->json([
            'changed' => $changed,
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
