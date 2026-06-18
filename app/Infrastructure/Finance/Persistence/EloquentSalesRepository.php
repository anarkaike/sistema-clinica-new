<?php

namespace App\Infrastructure\Finance\Persistence;

use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Transaction;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class EloquentSalesRepository implements SalesRepository
{
    public function __construct(
        protected Sale $sales,
        protected SaleItem $saleItems,
        protected Transaction $transactions
    ) {}

    public function createSaleAggregate(array $salePayload, array $itemsPayload, array $transactionPayload): int
    {
        return DB::transaction(function () use ($salePayload, $itemsPayload, $transactionPayload) {
            /** @var Sale $sale */
            $sale = $this->sales->newQuery()->create($salePayload);

            foreach ($itemsPayload as $itemPayload) {
                $this->saleItems->newQuery()->create($this->buildItemAttributes($sale, $itemPayload));
            }

            $this->transactions->newQuery()->create($this->buildTransactionAttributes(
                $sale,
                $transactionPayload
            ));

            return (int) $sale->getKey();
        });
    }

    public function findSaleAggregate(int $saleId): ?array
    {
        $sale = $this->sales->newQuery()
            ->with(['saleItems', 'transactions'])
            ->find($saleId);

        if (! $sale) {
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
        $this->sales->newQuery()
            ->whereKey($saleId)
            ->update([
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
        /** @var Sale $sale */
        $sale = $this->sales->newQuery()->findOrFail($saleId);

        $transaction = $this->transactions->newQuery()->create([
            'business_id' => $sale->business_id,
            'business_unit_id' => $sale->business_unit_id,
            'sale_id' => $saleId,
            'amount' => $amount->toFloat(),
            'payment_method' => $method->method,
            'transaction_date' => $metadata['transaction_date'] ?? Carbon::now(),
            'external_payment_id' => $metadata['external_payment_id'] ?? null,
            'status_lookup_id' => $metadata['status_lookup_id'] ?? null,
            'payment_metadata' => $this->buildPaymentMetadata($metadata, $installmentPlan),
            'created_by' => $sale->created_by,
        ]);

        return (int) $transaction->getKey();
    }

    protected function buildItemAttributes(Sale $sale, array $itemPayload): array
    {
        return [
            'business_id' => $sale->business_id,
            'business_unit_id' => $sale->business_unit_id,
            'sale_id' => $sale->getKey(),
            'service_id' => $itemPayload['service_id'] ?? null,
            'quantity' => $itemPayload['quantity'] ?? 1,
            'unit_price' => $itemPayload['unit_price'],
            'total_price' => $itemPayload['total_price'],
            'created_by' => $sale->created_by,
        ];
    }

    protected function buildTransactionAttributes(Sale $sale, array $payload): array
    {
        return [
            'business_id' => $sale->business_id,
            'business_unit_id' => $sale->business_unit_id,
            'sale_id' => $sale->getKey(),
            'amount' => $payload['amount'],
            'payment_method' => $payload['payment_method'],
            'transaction_date' => $this->resolveTransactionDate($payload),
            'external_payment_id' => $payload['payment_metadata']['external_payment_id'] ?? null,
            'status_lookup_id' => $payload['payment_metadata']['status_lookup_id'] ?? null,
            'payment_metadata' => $this->buildPaymentMetadata(
                $payload['payment_metadata'] ?? [],
                $payload['installment_plan'] ?? null
            ),
            'created_by' => $sale->created_by,
        ];
    }

    /**
     * Combina metadados de pagamento com o plano de parcelamento (se houver).
     *
     * @param  array<string, mixed>  $metadata
     * @param  InstallmentPlan|array<string, mixed>|null  $installmentPlan
     * @return array<string, mixed>
     */
    protected function buildPaymentMetadata(array $metadata, InstallmentPlan|array|null $installmentPlan): array
    {
        if ($installmentPlan === null) {
            return $metadata;
        }

        return array_merge($metadata, [
            'installment_plan' => $installmentPlan instanceof InstallmentPlan
                ? $installmentPlan->toArray()
                : $installmentPlan,
        ]);
    }

    protected function resolveTransactionDate(array $payload): CarbonInterface
    {
        if (! empty($payload['payment_metadata']['transaction_date'])) {
            return Carbon::parse($payload['payment_metadata']['transaction_date']);
        }

        return Carbon::now();
    }
}
