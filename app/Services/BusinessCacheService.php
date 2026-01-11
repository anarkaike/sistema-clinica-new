<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use App\Models\Business;

class BusinessCacheService
{
    /**
     * Cache de Business por slug (5 minutos)
     */
    public static function getCachedBusinessBySlug(string $slug): ?Business
    {
        $cacheKey = "business_slug_{$slug}";

        return Cache::remember($cacheKey, 300, function () use ($slug) {
            return Business::where('slug', $slug)->first();
        });
    }

    /**
     * Cache de Business por domínio (5 minutos)
     */
    public static function getCachedBusinessByDomain(string $domain): ?Business
    {
        $cacheKey = "business_domain_{$domain}";

        return Cache::remember($cacheKey, 300, function () use ($domain) {
            return Business::where('domain', $domain)->first();
        });
    }

    /**
     * Cache de Business por slug ou domínio (5 minutos)
     */
    public static function getCachedBusinessByIdentifier(string $identifier): ?Business
    {
        $cacheKey = "business_identifier_{$identifier}";

        return Cache::remember($cacheKey, 300, function () use ($identifier) {
            return Business::where(function ($q) use ($identifier) {
                $q->where('slug', $identifier)
                    ->orWhere('domain', $identifier);
            })->first();
        });
    }

    /**
     * Limpar cache de business específico
     */
    public static function clearBusinessCache(?Business $business): void
    {
        if (!$business) return;

        $keys = [
            "business_slug_{$business->slug}",
            "business_domain_{$business->domain}",
            "business_identifier_{$business->slug}",
        ];

        if ($business->domain) {
            $keys[] = "business_identifier_{$business->domain}";
        }

        foreach ($keys as $key) {
            Cache::forget($key);
        }
    }
}
