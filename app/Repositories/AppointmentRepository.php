<?php

namespace App\Repositories;

use App\Models\Appointment;
use App\Repositories\Contracts\AppointmentRepositoryInterface;
use App\Services\QueryOptimizationService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Cache;

class AppointmentRepository implements AppointmentRepositoryInterface
{
    public function all()
    {
        return QueryOptimizationService::optimizeAppointmentsQuery(Appointment::query())->paginate();
    }

    public function find($id): ?Appointment
    {
        $cacheKey = "appointment:{$id}";

        return Cache::remember($cacheKey, 3600, function () use ($id) {
            return QueryOptimizationService::optimizeAppointmentsQuery(Appointment::query())
                ->where('appointments.appointment_id', $id)
                ->first();
        });
    }

    public function create(array $data): Appointment
    {
        $appointment = Appointment::create($data);

        // Clear related caches
        $this->clearAppointmentCaches($appointment->business_id);

        return $appointment;
    }

    public function update($id, array $data): bool
    {
        $result = Appointment::query()->whereKey($id)->update($data) > 0;

        if ($result) {
            $appointment = Appointment::find($id);
            $this->clearAppointmentCaches($appointment->business_id);
        }

        return $result;
    }

    public function delete($id): bool
    {
        $appointment = Appointment::find($id);
        $result = Appointment::query()->whereKey($id)->delete() > 0;

        if ($result && $appointment) {
            $this->clearAppointmentCaches($appointment->business_id);
        }

        return $result;
    }

    public function query(): Builder
    {
        return QueryOptimizationService::optimizeAppointmentsQuery(Appointment::query());
    }

    public function hasConflict(
        int $userId,
        int $businessId,
        string $startTime,
        string $endTime,
        ?int $ignoreAppointmentId = null
    ): bool {
        return Appointment::query()
            ->where('business_id', $businessId)
            ->where('user_id', $userId)
            ->when($ignoreAppointmentId, fn (Builder $q) => $q->where('appointment_id', '!=', $ignoreAppointmentId))
            // Sobreposição: início existente < novo fim E fim existente > novo início
            ->where('start_time', '<', $endTime)
            ->where('end_time', '>', $startTime)
            // Ignora status que não ocupam a agenda (cancelado / no-show)
            ->where(function (Builder $q) {
                $q->whereNull('status_lookup_id')
                    ->orWhereNotIn('status_lookup_id', function ($sub) {
                        $sub->select('lookup_id')
                            ->from('lookups')
                            ->where('type', 'appointment_status')
                            ->whereIn('value', ['canceled', 'no_show']);
                    });
            })
            ->exists();
    }

    /**
     * Get appointments for a specific business with optimization
     */
    public function getForBusiness(int $businessId, int $limit = 50): \Illuminate\Database\Eloquent\Collection
    {
        $cacheKey = "business_appointments:{$businessId}:{$limit}";

        return Cache::remember($cacheKey, 300, function () use ($businessId, $limit) {
            return QueryOptimizationService::optimizeAppointmentsQuery(Appointment::query())
                ->where('appointments.business_id', $businessId)
                ->where('start_time', '>=', now()->subDays(30))
                ->orderBy('start_time', 'desc')
                ->limit($limit)
                ->get();
        });
    }

    /**
     * Get upcoming appointments for a business
     */
    public function getUpcomingForBusiness(int $businessId, int $hours = 24): \Illuminate\Database\Eloquent\Collection
    {
        $cacheKey = "upcoming_appointments:{$businessId}:{$hours}";

        return Cache::remember($cacheKey, 60, function () use ($businessId, $hours) {
            return QueryOptimizationService::optimizeAppointmentsQuery(Appointment::query())
                ->where('appointments.business_id', $businessId)
                ->where('start_time', '>=', now())
                ->where('start_time', '<=', now()->addHours($hours))
                ->orderBy('start_time')
                ->get();
        });
    }

    /**
     * Clear appointment-related caches
     */
    private function clearAppointmentCaches(int $businessId): void
    {
        $patterns = [
            "appointment:*",
            "business_appointments:{$businessId}:*",
            "upcoming_appointments:{$businessId}:*",
            "dashboard_stats:{$businessId}",
            "active_appointments:{$businessId}",
        ];

        foreach ($patterns as $pattern) {
            Cache::forget($pattern);
        }
    }
}
