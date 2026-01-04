<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\CalendarIntegrationRequest;
use App\Http\Requests\SyncCalendarIntegrationsRequest;
use App\Models\CalendarIntegration;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;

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

    public function update(\Orion\Http\Requests\Request $request, ...$args)
    {
        Log::info('CalendarIntegrationController::pre-update', [
            'request_path' => request()->path(),
            'request_method' => request()->method(),
            'x_business_id_header' => request()->header('X-Business-Id'),
            'x_business_slug_header' => request()->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest(request())->businessId(),
            'user_id' => request()->user()?->id,
        ]);

        Log::info('CalendarIntegrationController::update request', [
            'request_path' => request()->path(),
            'request_method' => request()->method(),
            'x_business_id_header' => request()->header('X-Business-Id'),
            'x_business_slug_header' => request()->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest(request())->businessId(),
            'user_id' => request()->user()?->id,
        ]);

        return parent::update($request, ...$args);
    }

    protected function resolveResourceModel($key)
    {
        $request = request();
        Log::info('CalendarIntegrationController::resolveResourceModel.before', [
            'request_path' => $request?->path(),
            'request_method' => $request?->method(),
            'x_business_id_header' => $request?->header('X-Business-Id'),
            'x_business_slug_header' => $request?->header('X-Business-Slug'),
            'tenant_context_business_id' => $request ? \App\Services\TenantContext::fromRequest($request)->businessId() : null,
            'user_id' => $request?->user()?->id,
            'model_key' => $key,
        ]);

        $model = parent::resolveResourceModel($key);

        Log::info('CalendarIntegrationController::resolveResourceModel.after', [
            'model_found' => (bool) $model,
            'resolved_key' => $model?->{$model?->getKeyName() ?? 'calendar_integration_id'},
            'model_business_id' => $model?->business_id,
        ]);

        return $model;
    }
}
