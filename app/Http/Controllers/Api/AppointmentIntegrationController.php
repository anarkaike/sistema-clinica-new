<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\AppointmentIntegrationRequest;
use App\Http\Requests\SyncAppointmentIntegrationsRequest;
use App\Models\AppointmentIntegration;
use Illuminate\Support\Carbon;

class AppointmentIntegrationController extends ResourceController
{
    use SyncableController;

    protected $model = AppointmentIntegration::class;

    protected $request = AppointmentIntegrationRequest::class;

    public function __construct()
    {
        $this->middleware('auth:sanctum');
        parent::__construct();
        // $this->authorizeResource(AppointmentIntegration::class, 'appointment_integration');
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncAppointmentIntegrationsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(AppointmentIntegration::class, $businessId, $since, $excludeIds, ['appointment_integrations.appointment_integration_id as id', 'appointment_integrations.deleted_at'], \App\Http\Resources\AppointmentIntegrationResource::class);
    }
}
