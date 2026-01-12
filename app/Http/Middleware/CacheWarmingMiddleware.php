<?php

namespace App\Http\Middleware;

use App\Services\QueryOptimizationService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class CacheWarmingMiddleware
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        // Only warm cache for successful GET requests
        if ($request->isMethod('GET') && $response->isSuccessful()) {
            $this->warmRelevantCaches($request);
        }

        return $response;
    }

    /**
     * Warm relevant caches based on the request
     */
    private function warmRelevantCaches(Request $request): void
    {
        $user = $request->user();
        if (!$user) return;

        // Get business context
        $businessId = $this->getBusinessId($request);
        if (!$businessId) return;

        // Warm caches based on request path
        $path = $request->path();

        if (str_contains($path, 'dashboard')) {
            QueryOptimizationService::warmupCache($businessId);
        }

        if (str_contains($path, 'appointments')) {
            $this->warmAppointmentCaches($businessId);
        }

        if (str_contains($path, 'patients')) {
            $this->warmPatientCaches($businessId);
        }
    }

    /**
     * Get business ID from request context
     */
    private function getBusinessId(Request $request): ?int
    {
        // Try from route parameter
        if ($request->route('business_id')) {
            return (int) $request->route('business_id');
        }

        // Try from query parameter
        if ($request->get('business_id')) {
            return (int) $request->get('business_id');
        }

        // Try from user's active business
        $user = $request->user();
        if ($user && method_exists($user, 'activeBusiness')) {
            return $user->activeBusiness()?->getKey();
        }

        return null;
    }

    /**
     * Warm appointment-related caches
     */
    private function warmAppointmentCaches(int $businessId): void
    {
        Cache::remember("upcoming_appointments:{$businessId}:24", 60, function () use ($businessId) {
            return \App\Models\Appointment::with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->where('start_time', '>=', now())
                ->where('start_time', '<=', now()->addHours(24))
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->limit(20)
                ->get();
        });

        Cache::remember("today_appointments:{$businessId}", 300, function () use ($businessId) {
            return \App\Models\Appointment::with(['userPatient.user', 'service'])
                ->where('business_id', $businessId)
                ->whereDate('start_time', today())
                ->whereNull('deleted_at')
                ->orderBy('start_time')
                ->get();
        });
    }

    /**
     * Warm patient-related caches
     */
    private function warmPatientCaches(int $businessId): void
    {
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
    }
}
