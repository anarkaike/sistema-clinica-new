<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\BusinessUnitHourRequest;
use App\Http\Requests\SyncBusinessUnitHoursRequest;
use App\Models\BusinessUnitHour;
use Illuminate\Support\Carbon;

class BusinessUnitHourController extends ResourceController
{
    use SyncableController;

    protected $model = BusinessUnitHour::class;

    protected $request = BusinessUnitHourRequest::class;

    public function exposedScopes(): array
    {
        return ['changedSince', 'excludeIds'];
    }

    public function sync(SyncBusinessUnitHoursRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // BusinessUnitHour não tem business_id direto, filtra via business_unit_id
        $changedQuery = BusinessUnitHour::query()
            ->whereHas('businessUnit', function ($q) use ($businessId) {
                $q->where('business_id', $businessId);
            })
            ->changedSince($since)
            ->excludeIds($excludeIds);

        // BusinessUnitHour não tem SoftDeletes
        return response()->json([
            'changed' => \App\Http\Resources\BusinessUnitHourResource::collection($changedQuery->get()),
            'deleted' => [],
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
