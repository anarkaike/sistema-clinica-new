<?php

namespace App\Application\Finance\Data;

use Spatie\LaravelData\Attributes\MapInputName;
use Spatie\LaravelData\Data;

/**
 * DTO para captura de pagamento.
 * TODO: adicionar validações específicas conforme necessidade.
 */
class CapturePaymentData extends Data
{
    public function __construct(
        #[MapInputName('transaction_id')]
        public readonly string $transactionId,
        public readonly string $externalPaymentId,
        public readonly int $amountInCents,
        public readonly string $currency = 'BRL',
    ) {
    }
}
