<?php

namespace App\Observers;

use App\Models\Sale;
use App\Models\SaleItem;

class SaleObserver
{
    /**
     * Handle the Sale "created" event.
     */
    public function created(Sale $sale): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the Sale "updated" event.
     */
    public function updated(Sale $sale): void
    {
        // Recalcular totais quando SaleItem for atualizado
        // Nota: Cálculo de totais pode ser feito via SaleItemObserver também
    }

    /**
     * Handle the Sale "deleted" event.
     */
    public function deleted(Sale $sale): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
