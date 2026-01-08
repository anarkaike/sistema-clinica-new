<?php

namespace App\Domain\Finance\Entities;

use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use InvalidArgumentException;

class SaleAggregate
{
    /**
     * @param  SaleItem[]  $items
     */
    public function __construct(
        public readonly int $businessId,
        public readonly int $businessUnitId,
        public readonly int $userPatientId,
        public readonly Money $totalAmount,
        public readonly Money $discountAmount,
        public readonly Money $finalAmount,
        public readonly PaymentMethod $paymentMethod,
        public readonly ?InstallmentPlan $installmentPlan,
        public readonly array $items,
        public readonly ?string $notes = null,
        public readonly ?int $createdBy = null,
    ) {
        $this->assertTotalsMatchItems();
    }

    protected function assertTotalsMatchItems(): void
    {
        $itemsTotal = array_reduce(
            $this->items,
            fn (Money $carry, SaleItem $item): Money => $carry->add($item->totalPrice),
            Money::zero($this->totalAmount->currency)
        );

        if (! $itemsTotal->equals($this->totalAmount)) {
            throw new InvalidArgumentException('Sale total does not match items subtotal.');
        }

        if ($this->finalAmount->amountInCents !== $this->totalAmount->amountInCents - $this->discountAmount->amountInCents) {
            throw new InvalidArgumentException('Final amount must equal total minus discount.');
        }
    }

    public function salePayload(): array
    {
        return [
            'business_id' => $this->businessId,
            'business_unit_id' => $this->businessUnitId,
            'user_patient_id' => $this->userPatientId,
            'total_amount' => $this->totalAmount->toFloat(),
            'discount_amount' => $this->discountAmount->toFloat(),
            'final_amount' => $this->finalAmount->toFloat(),
            'notes' => $this->notes,
            'created_by' => $this->createdBy,
        ];
    }

    /**
     * @return array<int, array>
     */
    public function itemsPayload(): array
    {
        return array_map(
            fn (SaleItem $item) => $item->toArray(),
            $this->items
        );
    }

    public function transactionPayload(): array
    {
        return [
            'amount' => $this->finalAmount->toFloat(),
            'payment_method' => $this->paymentMethod->method,
            'payment_metadata' => $this->paymentMethod->metadata,
            'installment_plan' => $this->installmentPlan?->toArray(),
        ];
    }
}
