<?php

namespace App\Services\Integrations\MercadoPago\DTOs;

use Spatie\LaravelData\Data;

class PreferenceData extends Data
{
    public function __construct(
        public array $items,
        public ?string $externalReference = null,
        public ?string $notificationUrl = null,
        public ?array $payer = null,
        public ?array $backUrls = null,
        public ?string $autoReturn = null,
        public ?array $paymentMethods = null,
        public ?string $statementDescriptor = null,
        public ?array $metadata = null,
    ) {}

    public function toMercadoPagoRequest(): array
    {
        $request = [
            'items' => $this->items,
        ];

        if ($this->externalReference) {
            $request['external_reference'] = $this->externalReference;
        }

        if ($this->notificationUrl) {
            $request['notification_url'] = $this->notificationUrl;
        }

        if ($this->payer) {
            $request['payer'] = $this->payer;
        }

        if ($this->backUrls) {
            $request['back_urls'] = $this->backUrls;
        }

        if ($this->autoReturn) {
            $request['auto_return'] = $this->autoReturn;
        }

        if ($this->paymentMethods) {
            $request['payment_methods'] = $this->paymentMethods;
        }

        if ($this->statementDescriptor) {
            $request['statement_descriptor'] = $this->statementDescriptor;
        }

        if ($this->metadata) {
            $request['metadata'] = $this->metadata;
        }

        return $request;
    }

    public static function forSingleItem(
        string $title,
        float $unitPrice,
        int $quantity = 1,
        ?string $currencyId = 'BRL',
        ?string $externalReference = null,
    ): self {
        return new self(
            items: [
                [
                    'title' => $title,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'currency_id' => $currencyId,
                ],
            ],
            externalReference: $externalReference,
        );
    }
}
