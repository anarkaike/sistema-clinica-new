<?php

namespace App\Observers;

use App\Models\SaleItem;
use App\Services\SaleService;

class SaleItemObserver
{
    public function __construct(
        protected SaleService $saleService
    ) {
    }

    /**
     * Handle the SaleItem "created" event.
     */
    public function created(SaleItem $saleItem): void
    {
        $this->recalculateSaleTotals($saleItem->sale_id);
    }

    /**
     * Handle the SaleItem "updated" event.
     */
    public function updated(SaleItem $saleItem): void
    {
        $this->recalculateSaleTotals($saleItem->sale_id);
    }

    /**
     * Handle the SaleItem "deleted" event.
     */
    public function deleted(SaleItem $saleItem): void
    {
        $this->recalculateSaleTotals($saleItem->sale_id);
    }

    /**
     * Recalcula totais da venda usando Service
     */
    protected function recalculateSaleTotals(int $saleId): void
    {
        try {
            $this->saleService->recalculateTotals($saleId);
        } catch (\InvalidArgumentException $e) {
            // Sale não encontrado, ignorar
        }
    }
}
