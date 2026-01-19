<?php

namespace App\Services\Integrations\MercadoPago\DTOs;

use Spatie\LaravelData\Data;

class PaymentResponseData extends Data
{
    public function __construct(
        public string $id,
        public string $status,
        public ?string $statusDetail = null,
        public ?float $transactionAmount = null,
        public ?string $currencyId = null,
        public ?string $paymentMethodId = null,
        public ?string $paymentTypeId = null,
        public ?string $externalReference = null,
        public ?string $dateCreated = null,
        public ?string $dateApproved = null,
        public ?array $payer = null,
        public ?array $metadata = null,
        public ?array $raw = null,
    ) {}

    public static function fromMercadoPagoResponse(object $payment): self
    {
        return new self(
            id: (string) $payment->id,
            status: $payment->status ?? 'unknown',
            statusDetail: $payment->status_detail ?? null,
            transactionAmount: $payment->transaction_amount ?? null,
            currencyId: $payment->currency_id ?? null,
            paymentMethodId: $payment->payment_method_id ?? null,
            paymentTypeId: $payment->payment_type_id ?? null,
            externalReference: $payment->external_reference ?? null,
            dateCreated: $payment->date_created ?? null,
            dateApproved: $payment->date_approved ?? null,
            payer: isset($payment->payer) ? (array) $payment->payer : null,
            metadata: isset($payment->metadata) ? (array) $payment->metadata : null,
            raw: (array) $payment,
        );
    }

    public function isApproved(): bool
    {
        return $this->status === 'approved';
    }

    public function isPending(): bool
    {
        return in_array($this->status, ['pending', 'in_process', 'authorized']);
    }

    public function isRejected(): bool
    {
        return $this->status === 'rejected';
    }

    public function isCancelled(): bool
    {
        return in_array($this->status, ['cancelled', 'refunded', 'charged_back']);
    }
}
