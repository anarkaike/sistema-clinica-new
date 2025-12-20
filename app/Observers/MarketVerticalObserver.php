<?php

namespace App\Observers;

use App\Models\MarketVertical;

class MarketVerticalObserver
{
    /**
     * Handle the MarketVertical "created" event.
     */
    public function created(MarketVertical $marketVertical): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the MarketVertical "updated" event.
     */
    public function updated(MarketVertical $marketVertical): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the MarketVertical "deleted" event.
     */
    public function deleted(MarketVertical $marketVertical): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
