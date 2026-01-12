<?php

namespace App\Jobs;

use App\Services\QueryOptimizationService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class CacheWarmingJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;
    public array $backoff = [30, 60, 120];

    /**
     * Create a new job instance.
     */
    public function __construct(
        public int $businessId,
        public array $options = []
    ) {
        $this->onQueue('cache-warming');
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $this->warmBusinessCache($this->businessId);
            $this->warmGlobalCache();

            // Log successful warming
            \Log::info("Cache warming completed for business {$this->businessId}");

        } catch (\Exception $e) {
            \Log::error("Cache warming failed for business {$this->businessId}: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Warm cache for a specific business
     */
    private function warmBusinessCache(int $businessId): void
    {
        // Warm dashboard statistics
        QueryOptimizationService::getDashboardStats($businessId);

        // Warm active appointments
        $this->warmAppointmentsCache($businessId);

        // Warm patients cache
        $this->warmPatientsCache($businessId);

        // Warm services cache
        $this->warmServicesCache($businessId);

        // Warm user memberships
        $this->warmMembershipsCache($businessId);

        // Warm recent sales
        $this->warmSalesCache($businessId);
    }

    /**
     * Warm appointments cache
     */
    private function warmAppointmentsCache(int $businessId): void
    {
        // Today's appointments
        Cache::remember("today_appointments:{$businessId}", 300, function () use ($businessId) {
            return \App\Models\Appointment::with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->whereDate('start_time', today())
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->limit(50)
                ->get();
        });

        // Upcoming appointments (next 24 hours)
        Cache::remember("upcoming_appointments:{$businessId}:24", 60, function () use ($businessId) {
            return \App\Models\Appointment::with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->where('start_time', '>=', now())
                ->where('start_time', '<=', now()->addHours(24))
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->limit(30)
                ->get();
        });

        // This week's appointments
        Cache::remember("week_appointments:{$businessId}", 600, function () use ($businessId) {
            return \App\Models\Appointment::with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->whereBetween('start_time', [
                    now()->startOfWeek(),
                    now()->endOfWeek()
                ])
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->get();
        });
    }

    /**
     * Warm patients cache
     */
    private function warmPatientsCache(int $businessId): void
    {
        // Active patients
        Cache::remember("active_patients:{$businessId}", 3600, function () use ($businessId) {
            return \App\Models\UserPatient::with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->whereNull('user_patients.deleted_at')
                ->orderBy('users.name')
                ->limit(100)
                ->get(['user_patients.*']);
        });

        // Recent patients
        Cache::remember("recent_patients:{$businessId}", 600, function () use ($businessId) {
            return \App\Models\UserPatient::with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->whereNull('user_patients.deleted_at')
                ->orderBy('user_patients.created_at', 'desc')
                ->limit(20)
                ->get(['user_patients.*']);
        });

        // Patients with upcoming appointments
        Cache::remember("patients_with_appointments:{$businessId}", 300, function () use ($businessId) {
            return \App\Models\UserPatient::with(['user'])
                ->join('users', 'user_patients.user_id', '=', 'users.id')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->leftJoin('appointments', 'user_patients.user_patient_id', '=', 'appointments.user_patient_id')
                ->where('memberships.business_id', $businessId)
                ->where('appointments.start_time', '>=', now())
                ->whereNull('user_patients.deleted_at')
                ->whereNull('appointments.deleted_at')
                ->distinct('user_patients.user_patient_id')
                ->orderBy('appointments.start_time')
                ->limit(50)
                ->get(['user_patients.*']);
        });
    }

    /**
     * Warm services cache
     */
    private function warmServicesCache(int $businessId): void
    {
        // All active services
        Cache::remember("services:{$businessId}", 3600, function () use ($businessId) {
            return \App\Models\Service::where('business_id', $businessId)
                ->whereNull('deleted_at')
                ->orderBy('name')
                ->get(['service_id', 'name', 'duration', 'price', 'description']);
        });

        // Popular services
        Cache::remember("popular_services:{$businessId}", 1800, function () use ($businessId) {
            return \App\Models\Service::withCount(['appointments' => function ($query) use ($businessId) {
                $query->where('business_id', $businessId)
                    ->where('start_time', '>=', now()->subMonths(3))
                    ->whereNull('deleted_at');
            }])
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->orderBy('appointments_count', 'desc')
            ->limit(10)
            ->get(['service_id', 'name', 'duration', 'price']);
        });
    }

    /**
     * Warm memberships cache
     */
    private function warmMembershipsCache(int $businessId): void
    {
        // Active users for business
        Cache::remember("business_users:{$businessId}", 1800, function () use ($businessId) {
            return DB::table('users')
                ->join('memberships', 'users.id', '=', 'memberships.user_id')
                ->where('memberships.business_id', $businessId)
                ->whereNull('users.deleted_at')
                ->select('users.id', 'users.name', 'users.email', 'memberships.role_id')
                ->orderBy('users.name')
                ->get();
        });

        // Role statistics
        Cache::remember("role_stats:{$businessId}", 3600, function () use ($businessId) {
            return DB::table('memberships')
                ->join('roles', 'memberships.role_id', '=', 'roles.role_id')
                ->where('memberships.business_id', $businessId)
                ->select('roles.name', DB::raw('COUNT(*) as count'))
                ->groupBy('roles.role_id', 'roles.name')
                ->orderBy('count', 'desc')
                ->get();
        });
    }

    /**
     * Warm sales cache
     */
    private function warmSalesCache(int $businessId): void
    {
        // Today's sales
        Cache::remember("today_sales:{$businessId}", 300, function () use ($businessId) {
            return \App\Models\Sale::with(['userPatient.user'])
                ->where('business_id', $businessId)
                ->whereDate('created_at', today())
                ->whereNull('deleted_at')
                ->orderBy('created_at', 'desc')
                ->limit(20)
                ->get();
        });

        // This month's revenue
        Cache::remember("monthly_revenue:{$businessId}", 600, function () use ($businessId) {
            return \App\Models\Sale::where('business_id', $businessId)
                ->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->whereNull('deleted_at')
                ->sum('total_amount');
        });
    }

    /**
     * Warm global cache (shared across all businesses)
     */
    private function warmGlobalCache(): void
    {
        // System lookups
        Cache::remember('system_lookups', 3600, function () {
            return \App\Models\Lookup::orderBy('category')
                ->orderBy('name')
                ->get(['lookup_id', 'category', 'name', 'value']);
        });

        // Active businesses count
        Cache::remember('active_businesses_count', 300, function () {
            return \App\Models\Business::whereNull('deleted_at')->count();
        });

        // System statistics
        Cache::remember('system_stats', 600, function () {
            return [
                'total_users' => \App\Models\User::whereNull('deleted_at')->count(),
                'total_businesses' => \App\Models\Business::whereNull('deleted_at')->count(),
                'total_appointments_today' => \App\Models\Appointment::whereDate('start_time', today())
                    ->whereNull('deleted_at')
                    ->count(),
            ];
        });
    }

    /**
     * Handle job failure
     */
    public function failed(\Throwable $exception): void
    {
        \Log::error("Cache warming job failed for business {$this->businessId}: " . $exception->getMessage());
    }
}
