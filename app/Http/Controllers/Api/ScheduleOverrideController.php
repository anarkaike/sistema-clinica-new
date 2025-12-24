<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ScheduleOverrideRequest;
use App\Http\Requests\SyncScheduleOverridesRequest;
use App\Models\ScheduleOverride;
use Illuminate\Support\Carbon;

class ScheduleOverrideController extends ResourceController
{
    use SyncableController;

    protected $model = ScheduleOverride::class;

    protected $request = ScheduleOverrideRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds'];
    }

    public function sync(SyncScheduleOverridesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // ScheduleOverride não tem SoftDeletes, então não precisa de deleted
        $changedQuery = ScheduleOverride::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);

        return response()->json([
            'changed' => \App\Http\Resources\ScheduleOverrideResource::collection($changedQuery->get()),
            'deleted' => [],
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
