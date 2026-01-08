<?php

namespace App\Application\Finance\Data;

use App\Application\Finance\Data\RegisterSaleItemData;
use App\Domain\Finance\Entities\SaleAggregate;
use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use Spatie\LaravelData\Data;

class RegisterSaleData extends Data
{
    /**
     * @param  RegisterSaleItemData[]  $items
     */
    public function __construct(
        public int $businessId,
        public int $businessUnitId,
        public int $userPatientId,
        public Money $totalAmount,
        public Money $discountAmount,
        public Money $finalAmount,
        public PaymentMethod $paymentMethod,
        public ?InstallmentPlan $installmentPlan,
        public array $items,
        public ?string $notes = null,
        public ?int $createdBy = null,
    ) {
    }

    public static function fromArray(array $payload): self
    {
        $items = array_map(
            fn ($item) => RegisterSaleItemData::fromArray($item),
            $payload['items'] ?? []
        );

        if (empty($items)) {
            throw new \InvalidArgumentException('Sale requires at least one item');
        }

        return new self(
            businessId: (int) $payload['business_id'],
            businessUnitId: (int) $payload['business_unit_id'],
            userPatientId: (int) $payload['user_patient_id'],
            totalAmount: Money::fromString((string) $payload['total_amount']),
            discountAmount: Money::fromString((string) ($payload['discount_amount'] ?? 0)),
            finalAmount: Money::fromString((string) $payload['final_amount']),
            paymentMethod: PaymentMethod::from($payload['payment_method'], $payload['payment_metadata'] ?? []),
            installmentPlan: isset($payload['installment_plan'])
                ? InstallmentPlan::fromArray($payload['installment_plan'])
                : null,
            items: $items,
            notes: $payload['notes'] ?? null,
            createdBy: isset($payload['created_by']) ? (int) $payload['created_by'] : null,
        );
    }

    public function toPayload(): array
    {
        return [
            'business_id' => $this->businessId,
            'business_unit_id' => $this->businessUnitId,
            'user_patient_id' => $this->userPatientId,
            'total_amount' => $this->totalAmount->toFloat(),
            'discount_amount' => $this->discountAmount->toFloat(),
            'final_amount' => $this->finalAmount->toFloat(),
            'payment_method' => $this->paymentMethod->method,
            'payment_metadata' => $this->paymentMethod->metadata,
            'installment_plan' => $this->installmentPlan?->toArray(),
            'items' => array_map(fn ($item) => $item->toArray(), $this->items),
            'notes' => $this->notes,
            'created_by' => $this->createdBy,
        ];
    }

    /**
     * @return RegisterSaleItemData[]
     */
    public function items(): array
    {
        return $this->items;
    }

    public function toAggregate(): SaleAggregate
    {
        return new SaleAggregate(
            businessId: $this->businessId,
            businessUnitId: $this->businessUnitId,
            userPatientId: $this->userPatientId,
            totalAmount: $this->totalAmount,
            discountAmount: $this->discountAmount,
            finalAmount: $this->finalAmount,
            paymentMethod: $this->paymentMethod,
            installmentPlan: $this->installmentPlan,
            items: array_map(
                fn (RegisterSaleItemData $item) => $item->toEntity(),
                $this->items
            ),
            notes: $this->notes,
            createdBy: $this->createdBy,
        );
    }
}
