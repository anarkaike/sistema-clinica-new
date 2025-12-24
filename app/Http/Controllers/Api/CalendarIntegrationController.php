<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\CalendarIntegrationRequest;
use App\Http\Requests\SyncCalendarIntegrationsRequest;
use App\Models\CalendarIntegration;
use Illuminate\Support\Carbon;

class CalendarIntegrationController extends ResourceController
{
    use SyncableController;

    protected $model = CalendarIntegration::class;

    protected $request = CalendarIntegrationRequest::class;

    public function __construct()
    {
        parent::__construct();
        $this->authorizeResource(CalendarIntegration::class, 'calendar_integration');
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncCalendarIntegrationsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(CalendarIntegration::class, $businessId, $since, $excludeIds, ['calendar_integrations.calendar_integration_id as id', 'calendar_integrations.deleted_at'], \App\Http\Resources\CalendarIntegrationResource::class);
    }
}
