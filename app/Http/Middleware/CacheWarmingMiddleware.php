<?php

namespace App\Http\Middleware;

use App\Services\QueryOptimizationService;
use Closure;
use Illuminate\Http\Request;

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
            QueryOptimizationService::warmBusinessCache($businessId);
        }

        if (str_contains($path, 'appointments')) {
            QueryOptimizationService::warmAppointmentsCache($businessId);
        }

        if (str_contains($path, 'patients')) {
            QueryOptimizationService::warmPatientsCache($businessId);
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

}
