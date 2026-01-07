<?php

namespace App\Application\Finance\Commands;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;

class CapturePaymentCommand
{
    public function __construct(
        public int $saleId,
        public ?int $transactionId,
        public Money $amount,
        public PaymentMethod $method,
        public array $metadata = [],
        public ?string $externalReference = null,
    ) {
    }

    public static function fromArray(array $payload): self
    {
        return new self(
            saleId: (int) $payload['sale_id'],
            transactionId: isset($payload['transaction_id']) ? (int) $payload['transaction_id'] : null,
            amount: Money::fromString((string) $payload['amount']),
            method: PaymentMethod::from($payload['payment_method'], $payload['payment_metadata'] ?? []),
            metadata: $payload['metadata'] ?? [],
            externalReference: $payload['external_reference'] ?? null
        );
    }
}
