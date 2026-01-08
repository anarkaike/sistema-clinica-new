<?php

namespace App\Infrastructure\Finance\Repositories;

use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;

class EloquentSalesRepository implements SalesRepository
{
    public function createSaleAggregate(array $salePayload, array $itemsPayload, array $transactionPayload): int
    {
        return DB::transaction(function () use ($salePayload, $itemsPayload, $transactionPayload) {
            $sale = Sale::create($salePayload);

            foreach ($itemsPayload as $item) {
                SaleItem::create([
                    'business_id' => $salePayload['business_id'],
                    'business_unit_id' => $salePayload['business_unit_id'],
                    'sale_id' => $sale->sale_id,
                    'service_id' => $item['service_id'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'total_price' => $item['total_price'],
                ]);
            }

            Transaction::create([
                'business_id' => $salePayload['business_id'],
                'business_unit_id' => $salePayload['business_unit_id'],
                'sale_id' => $sale->sale_id,
                'amount' => $transactionPayload['amount'],
                'payment_method' => $transactionPayload['payment_method'],
                'status_lookup_id' => $transactionPayload['status_lookup_id'] ?? null,
                'transaction_date' => $transactionPayload['transaction_date'] ?? now(),
                'external_payment_id' => $transactionPayload['external_payment_id'] ?? null,
                'payment_metadata' => $transactionPayload['payment_metadata'] ?? [],
            ]);

            return $sale->sale_id;
        });
    }

    public function findSaleAggregate(int $saleId): ?array
    {
        $sale = Sale::with(['saleItems', 'transactions'])->find($saleId);

        if (!$sale) {
            return null;
        }

        return [
            'sale' => $sale->toArray(),
            'items' => $sale->saleItems->toArray(),
            'transactions' => $sale->transactions->toArray(),
        ];
    }

    public function updateTotals(int $saleId, Money $totalAmount, Money $discountAmount, Money $finalAmount): void
    {
        Sale::where('sale_id', $saleId)->update([
            'total_amount' => $totalAmount->toFloat(),
            'discount_amount' => $discountAmount->toFloat(),
            'final_amount' => $finalAmount->toFloat(),
        ]);
    }

    public function addTransaction(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        ?InstallmentPlan $installmentPlan = null,
        array $metadata = []
    ): int {
        $sale = Sale::findOrFail($saleId);

        $transaction = Transaction::create([
            'business_id' => $sale->business_id,
            'business_unit_id' => $sale->business_unit_id,
            'sale_id' => $saleId,
            'amount' => $amount->toFloat(),
            'payment_method' => $method->value,
            'transaction_date' => now(),
            'payment_metadata' => array_merge($metadata, [
                'installment_plan' => $installmentPlan?->toArray(),
            ]),
        ]);

        return $transaction->transaction_id;
    }
}
