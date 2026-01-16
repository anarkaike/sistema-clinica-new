<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Traits\ApiResponseTrait;
use Illuminate\Http\Request;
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
    public function index(Request $request)
    {
        $query = Activity::query()
            ->with('causer', 'subject')
            ->latest();

        // Filtro por usuário
        if ($request->has('causer_id')) {
            $query->where('causer_id', $request->causer_id);
        }

        // Filtro por tipo de subject
        if ($request->has('subject_type')) {
            $query->where('subject_type', $request->subject_type);
        }

        // Filtro por período
        if ($request->has('start_date')) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }

        if ($request->has('end_date')) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        // Filtro por descrição (busca)
        if ($request->has('search')) {
            $query->where('description', 'ILIKE', "%{$request->search}%");
        }

        $activities = $query->paginate($request->get('per_page', 50));

        return $this->successResponse($activities);
    }

    /**
     * Retorna atividades de um recurso específico
     */
    public function forSubject(Request $request)
    {
        $request->validate([
            'subject_type' => 'required|string',
            'subject_id' => 'required|integer',
        ]);

        $activities = Activity::query()
            ->where('subject_type', $request->subject_type)
            ->where('subject_id', $request->subject_id)
            ->with('causer')
            ->latest()
            ->paginate(20);

        return $this->successResponse($activities);
    }
}
