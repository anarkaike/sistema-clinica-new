<?php

namespace App\Observers;

use App\Models\Sale;
use App\Models\SaleItem;

class SaleItemObserver
{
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
     * Recalcula totais da venda
     */
    protected function recalculateSaleTotals(int $saleId): void
    {
        $sale = Sale::find($saleId);
        if (!$sale) {
            return;
        }

        $totalAmount = SaleItem::where('sale_id', $saleId)
            ->sum('total_price');

        $discountAmount = $sale->discount_amount ?? 0;
        $finalAmount = $totalAmount - $discountAmount;

        $sale->update([
            'total_amount' => $totalAmount,
            'final_amount' => max(0, $finalAmount),
        ]);
    }
}
