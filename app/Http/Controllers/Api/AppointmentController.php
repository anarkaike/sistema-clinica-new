<?php

namespace App\Http\Controllers\Api;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Application\Agenda\Handlers\BookAppointmentHandler;
use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\AppointmentRequest;
use App\Http\Requests\SyncAppointmentsRequest;
use App\Models\Appointment;
use App\Services\AppointmentService;
use Illuminate\Support\Carbon;
use Orion\Http\Requests\Request;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/agenda-booking.md
class AppointmentController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected AppointmentService $appointmentService,
        protected BookAppointmentHandler $bookAppointmentHandler
    ) {
        $this->middleware('auth:sanctum');
        parent::__construct();
        $this->authorizeResource(Appointment::class, 'appointment');
    }

    protected $model = Appointment::class;

    protected $request = AppointmentRequest::class;

    public function searchableBy(): array
    {
        return ['notes_private', 'notes_public'];
    }

    public function filterableBy(): array
    {
        return ['appointment_id', 'business_id', 'business_unit_id', 'user_patient_id', 'user_id', 'service_id', 'status_lookup_id', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncAppointmentsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->appointmentService->performSync(Appointment::class, $businessId, $since, $excludeIds, ['appointments.appointment_id as id', 'appointments.deleted_at'], \App\Http\Resources\AppointmentResource::class);
    }

    public function store(Request $request)
    {
        $payload = $request->validated();
        $command = BookAppointmentCommand::fromArray($payload);
        $appointment = $this->bookAppointmentHandler->handle($command);

        return new \App\Http\Resources\AppointmentResource($appointment);
    }
}
