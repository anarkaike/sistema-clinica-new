<?php

namespace App\Application\Finance\Data;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\Entities\SaleItem as SaleItemEntity;
use Spatie\LaravelData\Data;

class RegisterSaleItemData extends Data
{
    public function __construct(
        public int $serviceId,
        public int $quantity,
        public Money $unitPrice,
        public Money $totalPrice,
        public ?string $notes = null,
    ) {
    }

    public static function fromArray(array $payload): self
    {
        return new self(
            serviceId: (int) $payload['service_id'],
            quantity: (int) ($payload['quantity'] ?? 1),
            unitPrice: Money::fromString((string) $payload['unit_price']),
            totalPrice: Money::fromString((string) $payload['total_price']),
            notes: $payload['notes'] ?? null
        );
    }

    public function toArray(): array
    {
        return [
            'service_id' => $this->serviceId,
            'quantity' => $this->quantity,
            'unit_price' => $this->unitPrice->toFloat(),
            'total_price' => $this->totalPrice->toFloat(),
            'notes' => $this->notes,
        ];
    }

    public function toEntity(): SaleItemEntity
    {
        return new SaleItemEntity(
            serviceId: $this->serviceId,
            quantity: $this->quantity,
            unitPrice: $this->unitPrice,
            totalPrice: $this->totalPrice,
            notes: $this->notes,
        );
    }
}
