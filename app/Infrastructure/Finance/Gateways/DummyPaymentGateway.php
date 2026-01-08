<?php

namespace App\Infrastructure\Finance\Gateways;

use App\Domain\Finance\ValueObjects\Money;

class DummyPaymentGateway implements PaymentGatewayInterface
{
    public function capture(string $externalPaymentId, Money $amount): bool
    {
        // Simula captura bem-sucedida para testes
        return true;
    }

    public function refund(string $externalPaymentId, Money $amount): bool
    {
        // Simula reembolso bem-sucedido para testes
        return true;
    }
}
