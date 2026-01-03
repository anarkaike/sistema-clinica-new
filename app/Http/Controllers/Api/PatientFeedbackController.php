<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\PatientFeedbackRequest;
use App\Http\Requests\SyncPatientFeedbacksRequest;
use App\Models\PatientFeedback;
use Illuminate\Support\Carbon;

class PatientFeedbackController extends ResourceController
{
    use SyncableController;

    protected $model = PatientFeedback::class;

    protected $request = PatientFeedbackRequest::class;

    public function __construct()
    {
        parent::__construct();
        // $this->authorizeResource(PatientFeedback::class, 'patient_feedback');
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncPatientFeedbacksRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(PatientFeedback::class, $businessId, $since, $excludeIds, ['patient_feedbacks.patient_feedback_id as id', 'patient_feedbacks.deleted_at'], \App\Http\Resources\PatientFeedbackResource::class);
    }
}
