<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\Lookup;
use App\Models\Membership;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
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
                'total_patients' => UserPatient::query()
                    ->whereHas('user.memberships', fn ($query) => $query->where('business_id', $businessId))
                    ->count(),

                'total_appointments' => Appointment::query()
                    ->forBusiness($businessId)
                    ->count(),

                'appointments_today' => Appointment::query()
                    ->forBusiness($businessId)
                    ->whereDate('start_time', today())
                    ->count(),

                'revenue_this_month' => SaleItem::query()
                    ->whereHas('sale', function ($query) use ($businessId) {
                        $query->forBusiness($businessId)
                            ->whereMonth('created_at', now()->month)
                            ->whereYear('created_at', now()->year);
                    })
                    ->sum('total_amount'),

                'upcoming_appointments' => Appointment::query()
                    ->forBusiness($businessId)
                    ->where('start_time', '>=', now())
                    ->where('start_time', '<=', now()->addDays(7))
                    ->count(),
            ];
        });
    }

    /**
     * Warm up cache for frequently accessed data
     */
    public static function warmupCache(int $businessId): void
    {
        self::warmBusinessCache($businessId);
    }

    public static function warmBusinessCache(int $businessId): void
    {
        self::getDashboardStats($businessId);
        self::warmAppointmentsCache($businessId);
        self::warmPatientsCache($businessId);
        self::warmServicesCache($businessId);
        self::warmMembershipsCache($businessId);
        self::warmSalesCache($businessId);
    }

    public static function warmGlobalCache(): void
    {
        Cache::remember('system_lookups', 3600, function () {
            return Lookup::query()
                ->orderBy('category')
                ->orderBy('name')
                ->get(['lookup_id', 'category', 'name', 'value']);
        });

        Cache::remember('active_businesses_count', 300, function () {
            return Business::query()->count();
        });

        Cache::remember('system_stats', 600, function () {
            return [
                'total_users' => User::query()->count(),
                'total_businesses' => Business::query()->count(),
                'total_appointments_today' => Appointment::query()
                    ->whereDate('start_time', today())
                    ->count(),
            ];
        });
    }

    public static function warmAppointmentsCache(int $businessId): void
    {
        Cache::remember("active_appointments:{$businessId}", 600, function () use ($businessId) {
            return Appointment::query()
                ->forBusiness($businessId)
                ->with(['userPatient.user', 'service'])
                ->where('start_time', '>=', now()->subHours(2))
                ->where('start_time', '<=', now()->addHours(24))
                ->orderBy('start_time')
                ->limit(50)
                ->get();
        });

        Cache::remember("today_appointments:{$businessId}", 300, function () use ($businessId) {
            return Appointment::query()
                ->forBusiness($businessId)
                ->with(['userPatient.user', 'service'])
                ->whereDate('start_time', today())
                ->orderBy('start_time')
                ->limit(50)
                ->get();
        });

        Cache::remember("upcoming_appointments:{$businessId}:24", 60, function () use ($businessId) {
            return Appointment::query()
                ->forBusiness($businessId)
                ->with(['userPatient.user', 'service'])
                ->where('start_time', '>=', now())
                ->where('start_time', '<=', now()->addHours(24))
                ->orderBy('start_time')
                ->limit(30)
                ->get();
        });

        Cache::remember("week_appointments:{$businessId}", 600, function () use ($businessId) {
            return Appointment::query()
                ->forBusiness($businessId)
                ->with(['userPatient.user', 'service'])
                ->whereBetween('start_time', [now()->startOfWeek(), now()->endOfWeek()])
                ->orderBy('start_time')
                ->get();
        });
    }

    public static function warmPatientsCache(int $businessId): void
    {
        Cache::remember("active_patients:{$businessId}", 3600, function () use ($businessId) {
            return UserPatient::query()
                ->with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->orderBy('users.name')
                ->limit(100)
                ->get(['user_patients.*']);
        });

        Cache::remember("recent_patients:{$businessId}", 600, function () use ($businessId) {
            return UserPatient::query()
                ->with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->orderBy('user_patients.created_at', 'desc')
                ->limit(20)
                ->get(['user_patients.*']);
        });

        Cache::remember("patients_with_appointments:{$businessId}", 300, function () use ($businessId) {
            return UserPatient::query()
                ->with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->leftJoin('appointments', 'user_patients.user_patient_id', '=', 'appointments.user_patient_id')
                ->where('memberships.business_id', $businessId)
                ->where('appointments.start_time', '>=', now())
                ->distinct('user_patients.user_patient_id')
                ->orderBy('appointments.start_time')
                ->limit(50)
                ->get(['user_patients.*']);
        });
    }

    public static function warmServicesCache(int $businessId): void
    {
        Cache::remember("services:{$businessId}", 3600, function () use ($businessId) {
            return Service::query()
                ->forBusiness($businessId)
                ->orderBy('name')
                ->get(['service_id', 'name', 'duration', 'price', 'description']);
        });

        Cache::remember("popular_services:{$businessId}", 1800, function () use ($businessId) {
            return Service::query()
                ->forBusiness($businessId)
                ->withCount(['appointments' => function ($query) use ($businessId) {
                    $query->forBusiness($businessId)
                        ->where('start_time', '>=', now()->subMonths(3));
                }])
                ->orderBy('appointments_count', 'desc')
                ->limit(10)
                ->get(['service_id', 'name', 'duration', 'price']);
        });
    }

    public static function warmMembershipsCache(int $businessId): void
    {
        Cache::remember("business_users:{$businessId}", 1800, function () use ($businessId) {
            return Membership::query()
                ->join('users', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->whereNull('users.deleted_at')
                ->select('users.id', 'users.name', 'users.email', 'memberships.role_id')
                ->orderBy('users.name')
                ->get();
        });

        Cache::remember("role_stats:{$businessId}", 3600, function () use ($businessId) {
            return Membership::query()
                ->join('roles', 'memberships.role_id', '=', 'roles.role_id')
                ->where('memberships.business_id', $businessId)
                ->select('roles.name', DB::raw('COUNT(*) as count'))
                ->groupBy('roles.role_id', 'roles.name')
                ->orderBy('count', 'desc')
                ->get();
        });
    }

    public static function warmSalesCache(int $businessId): void
    {
        Cache::remember("today_sales:{$businessId}", 300, function () use ($businessId) {
            return Sale::query()
                ->forBusiness($businessId)
                ->with(['userPatient.user'])
                ->whereDate('created_at', today())
                ->orderBy('created_at', 'desc')
                ->limit(20)
                ->get();
        });

        Cache::remember("monthly_revenue:{$businessId}", 600, function () use ($businessId) {
            return Sale::query()
                ->forBusiness($businessId)
                ->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->sum('total_amount');
        });
    }
}
