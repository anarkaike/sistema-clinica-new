<?php

namespace App\Domain\Finance\ValueObjects;

use InvalidArgumentException;

class PaymentMethod
{
    public const CREDIT_CARD = 'credit_card';
    public const DEBIT_CARD = 'debit_card';
    public const PIX = 'pix';
    public const CASH = 'cash';
    public const BANK_SLIP = 'bank_slip';
    public const TRANSFER = 'transfer';

    public const SUPPORTED = [
        self::CREDIT_CARD,
        self::DEBIT_CARD,
        self::PIX,
        self::CASH,
        self::BANK_SLIP,
        self::TRANSFER,
    ];

    public function __construct(
        public readonly string $method,
        public readonly array $metadata = []
    ) {
        $this->assertSupported($method);
    }

    public static function from(string $method, array $metadata = []): self
    {
        return new self($method, $metadata);
    }

    protected function assertSupported(string $method): void
    {
        if (! in_array($method, self::SUPPORTED, true)) {
            throw new InvalidArgumentException("Unsupported payment method [{$method}]");
        }
    }

    public function toArray(): array
    {
        return [
            'method' => $this->method,
            'metadata' => $this->metadata,
        ];
    }
}
