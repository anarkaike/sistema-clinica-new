<?php

namespace App\Infrastructure\Finance\Gateways;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use Illuminate\Support\Str;

/**
 * Gateway de referência para o piloto.
 * Apenas simula a captura e gera um identificador externo previsível.
 */
class NullPaymentGateway implements PaymentGatewayInterface
{
    public function capture(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): array {
        $externalReference = $metadata['external_payment_id'] ?? sprintf(
            'LOCAL-%s',
            Str::orderedUuid()->toString()
        );

        return [
            'status' => 'captured',
            'external_payment_id' => $externalReference,
            'metadata' => array_merge($metadata, [
                'sale_id' => $saleId,
                'method' => $method->method,
                'captured_at' => now()->toIso8601String(),
                'amount' => $amount->toFloat(),
            ]),
        ];
    }
}
