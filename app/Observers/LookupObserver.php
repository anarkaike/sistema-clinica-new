<?php

namespace App\Observers;

use App\Models\Lookup;
use App\Services\Cache\LookupCacheService;

class LookupObserver
{
    /**
     * Handle the Lookup "created" event.
     */
    public function created(Lookup $lookup): void
    {
        $this->invalidateLookupCache($lookup->type);
    }

    /**
     * Handle the Lookup "updated" event.
     */
    public function updated(Lookup $lookup): void
    {
        $this->invalidateLookupCache($lookup->type);
    }

    /**
     * Handle the Lookup "deleted" event.
     */
    public function deleted(Lookup $lookup): void
    {
        $this->invalidateLookupCache($lookup->type);
    }

    /**
     * Invalida cache de lookups por tipo
     */
    protected function invalidateLookupCache(?string $type): void
    {
        if ($type === null) {
            return;
        }

        app(LookupCacheService::class)->forgetByType($type);
    }
}
