<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SyncUserWorkSchedulesRequest;
use App\Http\Requests\UserWorkScheduleRequest;
use App\Models\UserWorkSchedule;
use Illuminate\Support\Carbon;

class UserWorkScheduleController extends ResourceController
{
    use SyncableController;

    protected $model = UserWorkSchedule::class;

    protected $request = UserWorkScheduleRequest::class;

    public function __construct()
    {
        parent::__construct();
        // $this->authorizeResource(UserWorkSchedule::class, 'user_work_schedule');
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncUserWorkSchedulesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(UserWorkSchedule::class, $businessId, $since, $excludeIds, ['user_work_schedules.user_work_schedule_id as id', 'user_work_schedules.deleted_at'], \App\Http\Resources\UserWorkScheduleResource::class);
    }
}
