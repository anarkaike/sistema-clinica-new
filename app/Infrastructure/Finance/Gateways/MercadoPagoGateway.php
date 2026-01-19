<?php

namespace App\Infrastructure\Finance\Gateways;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Services\Integrations\MercadoPago\DTOs\PaymentRequestData;
use App\Services\Integrations\MercadoPago\Exceptions\MercadoPagoException;
use App\Services\Integrations\MercadoPago\MercadoPagoService;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class MercadoPagoGateway implements PaymentGatewayInterface
{
    public function capture(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): array {
        $businessId = $metadata['business_id'] ?? null;

        $service = $businessId
            ? MercadoPagoService::forBusiness($businessId)
            : MercadoPagoService::global();

        if (! $service->getClient()->isConfigured()) {
            Log::warning('[MercadoPagoGateway] Not configured, returning simulated response', [
                'sale_id' => $saleId,
                'business_id' => $businessId,
            ]);

            return $this->simulatedResponse($saleId, $amount, $metadata);
        }

        try {
            $paymentData = new PaymentRequestData(
                amount: $amount->toFloat(),
                payerEmail: $metadata['payer_email'] ?? 'customer@example.com',
                paymentMethodId: $this->mapPaymentMethod($method->method),
                token: $metadata['card_token'] ?? null,
                installments: $metadata['installments'] ?? 1,
                description: $metadata['description'] ?? "Venda #{$saleId}",
                externalReference: $businessId ? "business_{$businessId}_sale_{$saleId}" : (string) $saleId,
                statementDescriptor: $metadata['statement_descriptor'] ?? null,
                idempotencyKey: $metadata['idempotency_key'] ?? Str::orderedUuid()->toString(),
                metadata: array_merge($metadata, [
                    'sale_id' => $saleId,
                    'source' => 'alpha_clinics',
                ]),
            );

            $response = $service->createPayment($paymentData);

            return [
                'status' => $response->status,
                'external_payment_id' => $response->id,
                'status_detail' => $response->statusDetail,
                'payment_method_id' => $response->paymentMethodId,
                'payment_type_id' => $response->paymentTypeId,
                'date_approved' => $response->dateApproved,
                'metadata' => [
                    'sale_id' => $saleId,
                    'business_id' => $businessId,
                    'amount' => $amount->toFloat(),
                    'currency' => $amount->currency,
                    'method' => $method->method,
                    'captured_at' => now()->toIso8601String(),
                    'using_tenant_credentials' => $service->getClient()->isUsingTenantCredentials(),
                ],
                'raw' => $response->raw,
            ];

        } catch (MercadoPagoException $e) {
            Log::error('[MercadoPagoGateway] Capture failed', [
                'sale_id' => $saleId,
                'error' => $e->getMessage(),
                'code' => $e->getCode(),
            ]);

            return [
                'status' => 'failed',
                'external_payment_id' => null,
                'error' => $e->getMessage(),
                'error_code' => $e->getCode(),
                'metadata' => [
                    'sale_id' => $saleId,
                    'business_id' => $businessId,
                    'amount' => $amount->toFloat(),
                    'failed_at' => now()->toIso8601String(),
                ],
            ];
        }
    }

    protected function mapPaymentMethod(string $method): string
    {
        return match ($method) {
            'credit_card' => 'master',
            'debit_card' => 'debmaster',
            'pix' => 'pix',
            'bank_slip' => 'bolbradesco',
            default => $method,
        };
    }

    protected function simulatedResponse(int $saleId, Money $amount, array $metadata): array
    {
        $externalReference = sprintf('MP-SIM-%s', Str::orderedUuid()->toString());

        return [
            'status' => 'approved',
            'external_payment_id' => $externalReference,
            'status_detail' => 'accredited',
            'simulated' => true,
            'metadata' => [
                'sale_id' => $saleId,
                'business_id' => $metadata['business_id'] ?? null,
                'amount' => $amount->toFloat(),
                'currency' => $amount->currency,
                'captured_at' => now()->toIso8601String(),
                'note' => 'Simulated response - Mercado Pago not configured',
            ],
        ];
    }
}
