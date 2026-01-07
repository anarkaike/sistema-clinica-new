<?php

namespace App\Domain\Finance\ValueObjects;

use InvalidArgumentException;

class Money
{
    public function __construct(
        public readonly int $amountInCents,
        public readonly string $currency
    ) {
        $this->assertCurrency($currency);
    }

    public static function fromFloat(float $amount, string $currency = 'BRL'): self
    {
        return new self(
            amountInCents: (int) round($amount * 100),
            currency: strtoupper($currency)
        );
    }

    public static function fromString(string $amount, string $currency = 'BRL'): self
    {
        if (! is_numeric($amount)) {
            throw new InvalidArgumentException("Invalid monetary value [{$amount}]");
        }

        return self::fromFloat((float) $amount, $currency);
    }

    public function add(Money $other): self
    {
        $this->assertSameCurrency($other);

        return new self($this->amountInCents + $other->amountInCents, $this->currency);
    }

    public function subtract(Money $other): self
    {
        $this->assertSameCurrency($other);

        return new self($this->amountInCents - $other->amountInCents, $this->currency);
    }

    public function toFloat(): float
    {
        return $this->amountInCents / 100;
    }

    public function toArray(): array
    {
        return [
            'amount' => $this->toFloat(),
            'currency' => $this->currency,
        ];
    }

    protected function assertCurrency(string $currency): void
    {
        if (! preg_match('/^[A-Z]{3}$/', strtoupper($currency))) {
            throw new InvalidArgumentException("Invalid currency code [{$currency}]");
        }
    }

    protected function assertSameCurrency(Money $other): void
    {
        if ($this->currency !== $other->currency) {
            throw new InvalidArgumentException('Currency mismatch between Money objects.');
        }
    }
}
