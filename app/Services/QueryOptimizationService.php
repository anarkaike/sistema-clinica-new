<?php

namespace App\Services;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class QueryOptimizationService
{
    /**
     * Apply eager loading to prevent N+1 queries
     */
    public static function applyEagerLoading(Builder $query, array $relations = []): Builder
    {
        $defaultRelations = [
            'appointments' => ['userPatient.user', 'service', 'businessUnit'],
            'patients' => ['user', 'appointments.service'],
            'users' => ['memberships.business'],
            'sales' => ['userPatient.user', 'saleItems.service'],
        ];

        $modelClass = $query->getModel();
        $modelKey = class_basename($modelClass);

        $relationsToLoad = $defaultRelations[strtolower($modelKey)] ?? $relations;

        if (!empty($relationsToLoad)) {
            $query->with($relationsToLoad);
        }

        return $query;
    }

    /**
     * Apply query caching for complex queries
     */
    public static function cacheQuery(Builder $query, string $key, int $ttl = 3600): mixed
    {
        $cacheKey = "query_cache:{$key}:" . md5($query->toSql() . serialize($query->getBindings()));

        return Cache::remember($cacheKey, $ttl, function () use ($query) {
            return $query->get();
        });
    }

    /**
     * Optimize appointments query with proper eager loading
     */
    public static function optimizeAppointmentsQuery(Builder $query): Builder
    {
        return $query->with([
            'userPatient.user',
            'service',
            'businessUnit',
            'user',
            // Temporariamente desabilitado para debug de transações abortadas
            // 'patientFeedbacks' => function ($q) {
            //     $q->select('appointment_id', 'rating', 'feedback', 'created_at');
            // }
        ])->select([
            'appointments.appointment_id',
            'user_patient_id',
            'business_id',
            'business_unit_id',
            'user_id',
            'service_id',
            'start_time',
            'end_time',
            'status_lookup_id',
            'notes_public',
            'created_at',
            'updated_at'
        ]);
    }

    /**
     * Optimize patients query with proper eager loading
     */
    public static function optimizePatientsQuery(Builder $query): Builder
    {
        return $query->with([
            'user' => function ($q) {
                $q->select('id', 'name', 'email', 'phone', 'created_at');
            },
            'appointments' => function ($q) {
                $q->select('appointment_id', 'user_patient_id', 'service_id', 'start_time', 'status_lookup_id')
                  ->orderBy('start_time', 'desc')
                  ->limit(5);
            }
        ])->select([
            'user_patients.user_patient_id',
            'user_id',
            'emergency_contact_name',
            'emergency_contact_phone',
            'address_city',
            'address_state',
            'created_at',
            'updated_at'
        ]);
    }

    /**
     * Optimize users query with proper eager loading
     */
    public static function optimizeUsersQuery(Builder $query): Builder
    {
        return $query->with([
            'memberships' => function ($q) {
                $q->select('id', 'user_id', 'business_id', 'role_id', 'created_at');
            },
            'memberships.business' => function ($q) {
                $q->select('business_id', 'name', 'trade_name');
            }
        ])->select([
            'users.id',
            'name',
            'email',
            'phone',
            'created_at',
            'updated_at'
        ]);
    }

    /**
     * Apply database index hints for better performance
     */
    public static function applyIndexHints(Builder $query, string $index): Builder
    {
        return $query->from(DB::raw("{$query->getModel()->getTable()} USE INDEX ({$index})"));
    }

    /**
     * Get optimized dashboard statistics
     */
    public static function getDashboardStats(int $businessId): array
    {
        $cacheKey = "dashboard_stats:{$businessId}";

        return Cache::remember($cacheKey, 300, function () use ($businessId) {
            return [
                'total_patients' => DB::table('user_patients')
                    ->join('users', 'user_patients.user_id', '=', 'users.id')
                    ->join('memberships', 'users.id', '=', 'memberships.user_id')
                    ->where('memberships.business_id', $businessId)
                    ->whereNull('user_patients.deleted_at')
                    ->count(),

                'total_appointments' => DB::table('appointments')
                    ->where('business_id', $businessId)
                    ->whereNull('deleted_at')
                    ->count(),

                'appointments_today' => DB::table('appointments')
                    ->where('business_id', $businessId)
                    ->whereDate('start_time', today())
                    ->whereNull('deleted_at')
                    ->count(),

                'revenue_this_month' => DB::table('sales')
                    ->join('sale_items', 'sales.sale_id', '=', 'sale_items.sale_id')
                    ->where('sales.business_id', $businessId)
                    ->whereMonth('sales.created_at', now()->month)
                    ->whereYear('sales.created_at', now()->year)
                    ->sum('sale_items.total_amount'),

                'upcoming_appointments' => DB::table('appointments')
                    ->where('business_id', $businessId)
                    ->where('start_time', '>=', now())
                    ->where('start_time', '<=', now()->addDays(7))
                    ->whereNull('deleted_at')
                    ->count(),
            ];
        });
    }

    /**
     * Warm up cache for frequently accessed data
     */
    public static function warmupCache(int $businessId): void
    {
        // Pre-load dashboard stats
        self::getDashboardStats($businessId);

        // Pre-load active appointments
        Cache::remember("active_appointments:{$businessId}", 600, function () use ($businessId) {
            return DB::table('appointments')
                ->with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->where('start_time', '>=', now()->subHours(2))
                ->where('start_time', '<=', now()->addHours(24))
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->limit(50)
                ->get();
        });

        // Pre-load services
        Cache::remember("services:{$businessId}", 3600, function () use ($businessId) {
            return DB::table('services')
                ->where('business_id', $businessId)
                ->whereNull('deleted_at')
                ->orderBy('name')
                ->get(['service_id', 'name', 'duration', 'price']);
        });
    }
}
