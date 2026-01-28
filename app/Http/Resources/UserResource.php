<?php

namespace App\Http\Resources;

use App\Services\TenantContext;

class UserResource extends BaseResource
{
    public function toArray($request): array
    {
        $ctx = TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();

        // Obtém membership do business atual (se houver)
        $membership = null;
        if ($businessId && $this->relationLoaded('memberships')) {
            $membership = $this->memberships
                ->where('business_id', $businessId)
                ->whereNull('deleted_at')
                ->first();
        } elseif ($businessId) {
            // Fallback: carrega membership se não foi eager loaded
            $membership = $this->membershipForBusiness($businessId);
        }

        $schedules = $this->userWorkSchedules;
        if ($businessId) {
             // Ensure type consistency for collection filtering
             $schedules = $schedules->where('business_id', $businessId);
        }

        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'full_name' => $this->full_name,
            'cpf' => $this->cpf,
            'birth_date' => optional($this->birth_date)->toDateString(),
            'avatar_url' => $this->avatar_url,
            'is_active' => (bool) $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            // Membership data para o business atual (se disponível)
            'membership' => $membership ? [
                'membership_id' => $membership->membership_id,
                'business_id' => $membership->business_id,
                'business_unit_id' => $membership->business_unit_id,
                'role_id' => $membership->role_id,
                'status' => $membership->status,
                'role' => $membership->relationLoaded('role') && $membership->role
                    ? new RoleResource($membership->role)
                    : null,
                'business_unit' => $membership->relationLoaded('businessUnit') && $membership->businessUnit
                    ? new BusinessUnitResource($membership->businessUnit)
                    : null,
            ] : null,
            'work_schedules' => $schedules
                ->sortBy(['day_of_week', 'start_time'])
                ->map(function ($schedule) {
                    return [
                        'user_work_schedule_id' => $schedule->user_work_schedule_id,
                        'user_id' => $schedule->user_id,
                        'day_of_week' => (int) $schedule->day_of_week,
                        'period_type' => $schedule->period_type,
                        'start_time' => $schedule->start_time,
                        'end_time' => $schedule->end_time,
                    ];
                })->values(),
        ];
    }
}
