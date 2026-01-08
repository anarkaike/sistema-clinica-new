<?php

namespace App\Infrastructure\Finance\Gateways;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;

interface PaymentGatewayInterface
{
    /**
     * Dispara a captura do pagamento no provedor externo.
     *
     * @return array<string, mixed> Resultado bruto do gateway (ex.: IDs externos, status, payload completo)
     */
    public function capture(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): array;
}
