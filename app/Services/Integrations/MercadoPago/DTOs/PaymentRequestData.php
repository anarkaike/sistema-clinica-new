<?php

namespace App\Services\Integrations\MercadoPago\DTOs;

use Spatie\LaravelData\Data;

class PaymentRequestData extends Data
{
    public function __construct(
        public float $amount,
        public string $payerEmail,
        public string $paymentMethodId,
        public ?string $token = null,
        public int $installments = 1,
        public ?string $description = null,
        public ?string $externalReference = null,
        public ?string $statementDescriptor = null,
        public ?string $idempotencyKey = null,
        public ?array $metadata = null,
        public ?array $payer = null,
    ) {}

    public function toMercadoPagoRequest(): array
    {
        $request = [
            'transaction_amount' => $this->amount,
            'payment_method_id' => $this->paymentMethodId,
            'installments' => $this->installments,
            'payer' => $this->payer ?? [
                'email' => $this->payerEmail,
            ],
        ];

        if ($this->token) {
            $request['token'] = $this->token;
        }

        if ($this->description) {
            $request['description'] = $this->description;
        }

        if ($this->externalReference) {
            $request['external_reference'] = $this->externalReference;
        }

        if ($this->statementDescriptor) {
            $request['statement_descriptor'] = $this->statementDescriptor;
        }

        if ($this->metadata) {
            $request['metadata'] = $this->metadata;
        }

        return $request;
    }
}
