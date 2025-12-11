<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\SystemNotification;
use App\Http\Requests\SystemNotificationRequest;
use App\Http\Requests\SyncSystemNotificationsRequest;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Concerns\SyncableController;
 

class SystemNotificationController extends ResourceController
{
    use SyncableController;
    protected $model = SystemNotification::class;
    protected $request = SystemNotificationRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function searchableBy(): array
    {
        return ['title','message','type','status'];
    }

    public function filterableBy(): array
    {
        return ['notification_id','business_id','business_unit_id','user_id','status','created_at','updated_at'];
    }

    public function sync(SyncSystemNotificationsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        return $this->performSync(SystemNotification::class, $businessId, $since, $excludeIds, ['system_notifications.notification_id as id', 'system_notifications.deleted_at'], \App\Http\Resources\SystemNotificationResource::class);
    }
}
