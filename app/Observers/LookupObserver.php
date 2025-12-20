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
        $this->invalidateLookupCache($lookup->category_lookup_id);
    }

    /**
     * Handle the Lookup "updated" event.
     */
    public function updated(Lookup $lookup): void
    {
        $this->invalidateLookupCache($lookup->category_lookup_id);
    }

    /**
     * Handle the Lookup "deleted" event.
     */
    public function deleted(Lookup $lookup): void
    {
        $this->invalidateLookupCache($lookup->category_lookup_id);
    }

    /**
     * Invalida cache de lookups por categoria
     */
    protected function invalidateLookupCache(int $categoryLookupId): void
    {
        // TODO: Implementar invalidação de cache de lookups
        // Cache::forget("lookups_category_{$categoryLookupId}");
    }
}
