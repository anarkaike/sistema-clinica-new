<?php

namespace App\Application\Agenda\Services;

use App\Models\SaleItem;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class SaleItemConsumptionService
{
    public function __construct(
        protected SaleItem $saleItems
    ) {
    }

    public function reserveSaleItem(int $saleItemId, int $userPatientId, int $businessId): SaleItem
    {
        /** @var SaleItem|null $saleItem */
        $saleItem = $this->saleItems->newQuery()
            ->whereKey($saleItemId)
            ->where('business_id', $businessId)
            ->whereHas('sale', fn ($query) => $query->where('user_patient_id', $userPatientId))
            ->lockForUpdate()
            ->first();

        if (! $saleItem) {
            throw (new ModelNotFoundException())->setModel(SaleItem::class, [$saleItemId]);
        }

        if ($saleItem->quantity !== null && $saleItem->consumed_quantity >= $saleItem->quantity) {
            throw new \RuntimeException('Sale item has no remaining balance.');
        }

        return $saleItem;
    }

    public function markConsumed(SaleItem $saleItem, CarbonInterface $consumedAt): void
    {
        $saleItem->increment('consumed_quantity');
        $saleItem->last_consumed_at = $consumedAt;
        $saleItem->save();
    }
}
