<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ActivityLogRequest;
use App\Http\Requests\Api\ActivityLogForSubjectRequest;
use App\Http\Traits\ApiResponseTrait;
use Illuminate\Http\JsonResponse;
use Spatie\Activitylog\Models\Activity;

/**
 * Controller para consulta de logs de atividades
 */
class ActivityLogController extends Controller
{
    use ApiResponseTrait;

    /**
     * Lista atividades com filtros
     */
    public function index(ActivityLogRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $perPage = $validated['per_page'] ?? 50;

        $query = Activity::query()
            ->with('causer', 'subject')
            ->latest();

        if (isset($validated['causer_id'])) {
            $query->where('causer_id', $validated['causer_id']);
        }

        if (isset($validated['subject_type'])) {
            $query->where('subject_type', $validated['subject_type']);
        }

        if (isset($validated['start_date'])) {
            $query->whereDate('created_at', '>=', $validated['start_date']);
        }

        if (isset($validated['end_date'])) {
            $query->whereDate('created_at', '<=', $validated['end_date']);
        }

        if (isset($validated['search'])) {
            $query->where('description', 'ILIKE', "%{$validated['search']}%");
        }

        $activities = $query->paginate((int) $perPage);

        return $this->successResponse($activities);
    }

    /**
     * Retorna atividades de um recurso específico
     */
    public function forSubject(ActivityLogForSubjectRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $activities = Activity::query()
            ->where('subject_type', $validated['subject_type'])
            ->where('subject_id', $validated['subject_id'])
            ->with('causer')
            ->latest()
            ->paginate(20);

        return $this->successResponse($activities);
    }
}
