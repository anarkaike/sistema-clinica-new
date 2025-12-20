<?php

namespace App\Services;

use App\Models\Sale;
use App\Models\SaleItem;
use App\Repositories\Contracts\SaleRepositoryInterface;

class SaleService
{
    public function __construct(
        protected SaleRepositoryInterface $repository
    ) {
    }

    /**
     * Recalcula totais da venda baseado nos SaleItems
     */
    public function recalculateTotals(int $saleId): Sale
    {
        $sale = $this->repository->find($saleId);
        if (!$sale) {
            throw new \InvalidArgumentException("Sale {$saleId} not found");
        }

        $totalAmount = SaleItem::where('sale_id', $saleId)
            ->sum('total_price');

        $discountAmount = $sale->discount_amount ?? 0;
        $finalAmount = $totalAmount - $discountAmount;

        $this->repository->update($sale->sale_id, [
            'total_amount' => $totalAmount,
            'final_amount' => max(0, $finalAmount),
        ]);

        return $sale->fresh();
    }
}
