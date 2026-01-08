<?php

namespace App\Domain\Finance\Entities;

use App\Domain\Finance\ValueObjects\Money;
use InvalidArgumentException;

class SaleItem
{
    public function __construct(
        public readonly int $serviceId,
        public readonly int $quantity,
        public readonly Money $unitPrice,
        public readonly Money $totalPrice,
        public readonly ?string $notes = null,
    ) {
        $this->assertQuantity();
        $this->assertSubtotalMatches();
    }

    protected function assertQuantity(): void
    {
        if ($this->quantity < 1) {
            throw new InvalidArgumentException('Sale item quantity must be >= 1');
        }
    }

    protected function assertSubtotalMatches(): void
    {
        $expected = $this->unitPrice->multiply($this->quantity);
        if ($expected->amountInCents !== $this->totalPrice->amountInCents) {
            throw new InvalidArgumentException('Sale item total must match unit price x quantity');
        }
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
}
