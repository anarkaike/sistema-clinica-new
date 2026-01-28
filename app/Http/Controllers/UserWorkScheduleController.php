<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\UserWorkSchedule;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserWorkScheduleController extends Controller
{
    /**
     * Listar horários de trabalho de um usuário
     */
    public function index(Request $request, int $userId): JsonResponse
    {
        $user = $request->user();
        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();
        if (! $businessId) {
            $businessId = $user->business_id;
        }
        if (! $businessId) {
            abort(400, 'Business ID is required context for this action.');
        }

        $schedules = UserWorkSchedule::where('user_id', $userId)
            ->where('business_id', $businessId)
            ->orderBy('day_of_week')
            ->orderBy('start_time')
            ->get();

        return response()->json($schedules);
    }

    /**
     * Salvar horários de trabalho de um usuário
     * Estratégia: deletar todos e recriar (replace)
     */
    public function store(Request $request, int $userId): JsonResponse
    {
        $validated = $request->validate([
            'schedules' => 'present|array',
            'schedules.*.day_of_week' => 'required|integer|between:1,7',
            'schedules.*.period_type' => 'required|string|max:20',
            'schedules.*.start_time' => 'required|date_format:H:i',
            'schedules.*.end_time' => 'required|date_format:H:i',
        ]);

        $user = $request->user();
        
        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();
        
        // Fallback or validation if businessId is missing
        if (!$businessId) {
             // Try to get from user if context is empty (legacy fallback)
             $businessId = $user->business_id;
        }
        
        if (!$businessId) {
            abort(400, 'Business ID is required context for this action.');
        }

        $businessUnitId = $user->membershipForBusiness($businessId)?->business_unit_id;

        DB::transaction(function () use ($userId, $businessId, $businessUnitId, $validated, $user) {
            // Deletar agendas existentes
            UserWorkSchedule::where('user_id', $userId)
                ->where('business_id', $businessId)
                ->delete();

            // Criar novas agendas
            $created = [];
            foreach ($validated['schedules'] as $schedule) {
                $created[] = UserWorkSchedule::create([
                    'user_id' => $userId,
                    'business_id' => $businessId,
                    'business_unit_id' => $businessUnitId,
                    'day_of_week' => $schedule['day_of_week'],
                    'period_type' => $schedule['period_type'],
                    'start_time' => $schedule['start_time'],
                    'end_time' => $schedule['end_time'],
                    'created_by' => $user->id,
                ]);
            }

            return $created;
        });

        // Recarregar para retornar dados completos
        $schedules = UserWorkSchedule::where('user_id', $userId)
            ->where('business_id', $businessId)
            ->orderBy('day_of_week')
            ->orderBy('start_time')
            ->get();

        return response()->json($schedules, 201);
    }
}
