<?php

namespace App\Domain\Finance\ValueObjects;

use InvalidArgumentException;

class InstallmentPlan
{
    public function __construct(
        public readonly int $installments,
        public readonly float $interestRate,
        public readonly ?string $firstDueDate = null
    ) {
        if ($installments < 1) {
            throw new InvalidArgumentException('Installments must be >= 1');
        }
        if ($interestRate < 0) {
            throw new InvalidArgumentException('Interest rate cannot be negative');
        }
    }

    public static function none(): self
    {
        return new self(installments: 1, interestRate: 0.0);
    }

    public static function fromArray(array $data): self
    {
        return new self(
            installments: (int) ($data['installments'] ?? 1),
            interestRate: (float) ($data['interest_rate'] ?? 0),
            firstDueDate: $data['first_due_date'] ?? null
        );
    }

    public function toArray(): array
    {
        return [
            'installments' => $this->installments,
            'interest_rate' => $this->interestRate,
            'first_due_date' => $this->firstDueDate,
        ];
    }

    public function hasInterest(): bool
    {
        return $this->interestRate > 0;
    }
}
