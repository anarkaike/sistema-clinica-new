<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\NotificationSettingRequest;
use App\Http\Requests\SyncNotificationSettingsRequest;
use App\Models\NotificationSetting;
use Illuminate\Support\Carbon;
use App\Services\SyncService;

class NotificationSettingController extends ResourceController
{
    use SyncableController {
        SyncableController::__construct as private syncableControllerConstruct;
    }

    protected $model = NotificationSetting::class;

    protected $request = NotificationSettingRequest::class;

    public function __construct(SyncService $syncService)
    {
        parent::__construct();
        $this->syncableControllerConstruct($syncService);
        // $this->authorizeResource(NotificationSetting::class, 'notification_setting');
    }

    public function searchableBy(): array
    {
        return [];
    }

    public function filterableBy(): array
    {
        return ['notification_setting_id', 'business_id', 'business_unit_id', 'user_id', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncNotificationSettingsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(NotificationSetting::class, $businessId, $since, $excludeIds, ['notification_settings.notification_setting_id as id', 'notification_settings.deleted_at'], \App\Http\Resources\NotificationSettingResource::class);
    }
}
