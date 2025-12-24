<?php

namespace App\Observers;

use App\Models\Doc;

class DocObserver
{
    /**
     * Handle the Doc "creating" event.
     * Gera public_token automaticamente se visibility_level for 'public_link'
     */
    public function creating(Doc $doc): void
    {
        if ($doc->visibility_level === 'public_link' && ! $doc->public_token) {
            $doc->public_token = bin2hex(random_bytes(32));
        }
    }

    /**
     * Handle the Doc "updating" event.
     * Gera public_token se visibility_level mudou para 'public_link' e não há token
     */
    public function updating(Doc $doc): void
    {
        if ($doc->isDirty('visibility_level') && $doc->visibility_level === 'public_link' && ! $doc->public_token) {
            $doc->public_token = bin2hex(random_bytes(32));
        }

        // Remove token se visibility_level mudou para algo diferente de 'public_link'
        if ($doc->isDirty('visibility_level') && $doc->visibility_level !== 'public_link' && $doc->public_token) {
            $doc->public_token = null;
        }
    }

    /**
     * Handle the Doc "created" event.
     */
    public function created(Doc $doc): void
    {
        //
    }

    /**
     * Handle the Doc "updated" event.
     */
    public function updated(Doc $doc): void
    {
        //
    }

    /**
     * Handle the Doc "deleted" event.
     */
    public function deleted(Doc $doc): void
    {
        //
    }

    /**
     * Handle the Doc "restored" event.
     */
    public function restored(Doc $doc): void
    {
        //
    }

    /**
     * Handle the Doc "force deleted" event.
     */
    public function forceDeleted(Doc $doc): void
    {
        //
    }
}
