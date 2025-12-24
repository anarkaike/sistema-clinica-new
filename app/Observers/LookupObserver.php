<?php

namespace App\Observers;

use App\Models\Lookup;
use Illuminate\Support\Facades\Cache;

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

        // TODO: Implementar invalidação de cache de lookups
        // Cache::forget("lookups_type_{$type}");
    }
}
