<?php

namespace App\Services\Integrations\MercadoPago;

use App\Models\MercadoPagoTransaction;
use App\Models\MercadoPagoSubscription;
use App\Services\Integrations\MercadoPago\DTOs\WebhookPayloadData;
use App\Services\Integrations\MercadoPago\Exceptions\MercadoPagoException;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class MercadoPagoWebhookHandler
{
    public function handle(WebhookPayloadData $payload): array
    {
        Log::info('[MercadoPagoWebhookHandler] Processing webhook', [
            'type' => $payload->type,
            'action' => $payload->action,
            'resource_id' => $payload->getResourceId(),
        ]);

        return match ($payload->type) {
            'payment' => $this->handlePayment($payload),
            'subscription' => $this->handleSubscription($payload),
            'invoice' => $this->handleInvoice($payload),
            'merchant_order' => $this->handleMerchantOrder($payload),
            default => $this->handleUnknown($payload),
        };
    }

    protected function handlePayment(WebhookPayloadData $payload): array
    {
        $paymentId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing payment webhook', [
            'payment_id' => $paymentId,
            'action' => $payload->action,
        ]);

        try {
            // 1. Tentar encontrar transação local para obter business_id
            $transaction = MercadoPagoTransaction::where('payment_id', $paymentId)->first();
            $businessId = $transaction?->business_id;

            // 2. Se não encontrou, tentar extrair do payload
            if (! $businessId) {
                $businessId = $this->extractBusinessId($payload);
            }

            // 3. Inicializar serviço e buscar dados na API
            $service = $businessId
                ? MercadoPagoService::forBusiness($businessId)
                : MercadoPagoService::global();

            $paymentData = $service->getPayment($paymentId);

            // 4. Se ainda não temos business_id, tentar extrair do metadata da API
            if (! $businessId && ! empty($paymentData->metadata['business_id'])) {
                $businessId = (int) $paymentData->metadata['business_id'];
            }

            // 5. Atualizar dados da transação
            $transaction = MercadoPagoTransaction::firstOrNew(['payment_id' => $paymentId]);
            
            $transaction->fill([
                'business_id' => $businessId,
                'status' => $paymentData->status,
                'status_detail' => $paymentData->statusDetail,
                'amount' => $paymentData->transactionAmount,
                'net_amount' => $paymentData->raw['transaction_details']['net_received_amount'] ?? null,
                'fee_amount' => $paymentData->raw['fee_details'][0]['amount'] ?? null,
                'currency' => $paymentData->currencyId,
                'payment_method_id' => $paymentData->paymentMethodId,
                'payment_type' => $paymentData->paymentTypeId,
                'installments' => $paymentData->raw['installments'] ?? 1,
                'payer_email' => $paymentData->payer['email'] ?? null,
                'payer_name' => trim(($paymentData->payer['first_name'] ?? '') . ' ' . ($paymentData->payer['last_name'] ?? '')),
                'payer_document' => $paymentData->payer['identification']['number'] ?? null,
                'external_reference' => $paymentData->externalReference,
                'description' => $paymentData->raw['description'] ?? null,
                'webhook_data' => $payload->raw,
                'processed_at' => now(),
            ]);

            $transaction->save();

            Log::info('[MercadoPagoWebhookHandler] Payment processed successfully', [
                'transaction_id' => $transaction->transaction_id,
                'status' => $transaction->status,
                'business_id' => $businessId,
            ]);

            return [
                'processed' => true,
                'type' => 'payment',
                'resource_id' => $paymentId,
                'action' => $payload->action,
                'transaction_id' => $transaction->transaction_id,
            ];

        } catch (\Exception $e) {
            Log::error('[MercadoPagoWebhookHandler] Error processing payment', [
                'payment_id' => $paymentId,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }

    protected function handleSubscription(WebhookPayloadData $payload): array
    {
        $subscriptionId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing subscription webhook', [
            'subscription_id' => $subscriptionId,
            'action' => $payload->action,
        ]);

        try {
            // Buscar ou criar assinatura
            $subscription = MercadoPagoSubscription::firstOrNew(
                ['preapproval_id' => $subscriptionId]
            );

            // 1. Tentar obter business_id existente
            $businessId = $subscription->business_id;

            // 2. Se não tem, tentar extrair do payload
            if (! $businessId) {
                $businessId = $this->extractBusinessId($payload);
            }

            // 3. Se ainda não tem, buscar na API
            if (! $businessId) {
                try {
                    $service = MercadoPagoService::global();
                    $preapproval = $service->getPreapproval($subscriptionId);

                    // Tentar extrair de external_reference da API
                    if (! empty($preapproval->external_reference)) {
                        if (preg_match('/business_(\d+)/', $preapproval->external_reference, $matches)) {
                            $businessId = (int) $matches[1];
                        }
                    }

                    // Tentar metadata se existir
                    if (! $businessId && isset($preapproval->metadata)) {
                        $metadata = $preapproval->metadata;
                        if (is_object($metadata) && isset($metadata->business_id)) {
                            $businessId = (int) $metadata->business_id;
                        } elseif (is_array($metadata) && isset($metadata['business_id'])) {
                            $businessId = (int) $metadata['business_id'];
                        }
                    }
                } catch (\Exception $e) {
                    Log::warning('[MercadoPagoWebhookHandler] Failed to fetch preapproval details', [
                        'error' => $e->getMessage()
                    ]);
                }
            }

            // Extrair dados do webhook
            $data = $payload->raw['data'] ?? [];
            
            // Atualizar dados da assinatura
            $subscription->fill([
                'business_id' => $businessId,
                'status' => $data['status'] ?? 'pending',
                'reason' => $data['reason'] ?? null,
                'plan_id' => $data['preapproval_plan_id'] ?? null,
                'amount' => $data['auto_recurring']['transaction_amount'] ?? 0,
                'currency' => $data['auto_recurring']['currency_id'] ?? 'BRL',
                'frequency' => $data['auto_recurring']['frequency'] ?? null,
                'frequency_type' => $data['auto_recurring']['frequency_type'] ?? null,
                'start_date' => $data['start_date'] ?? null,
                'end_date' => $data['end_date'] ?? null,
                'next_payment_date' => $data['next_payment_date'] ?? null,
                'payer_email' => $data['payer_email'] ?? null,
                'external_reference' => $data['external_reference'] ?? null,
                'webhook_data' => $payload->raw,
            ]);

            $subscription->save();

            // Aplica/remove bloqueio do tenant conforme o status da assinatura.
            if ($businessId) {
                event(new \App\Domain\Finance\Events\SubscriptionStatusChanged(
                    businessId: (int) $businessId,
                    status: (string) $subscription->status,
                    preapprovalId: $subscriptionId,
                ));
            }

            Log::info('[MercadoPagoWebhookHandler] Subscription processed successfully', [
                'subscription_id' => $subscription->subscription_id,
                'status' => $subscription->status,
            ]);

            return [
                'processed' => true,
                'type' => 'subscription',
                'resource_id' => $subscriptionId,
                'action' => $payload->action,
                'subscription_id' => $subscription->subscription_id,
            ];
        } catch (\Exception $e) {
            Log::error('[MercadoPagoWebhookHandler] Error processing subscription', [
                'subscription_id' => $subscriptionId,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }

    protected function handleInvoice(WebhookPayloadData $payload): array
    {
        $invoiceId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing invoice webhook', [
            'invoice_id' => $invoiceId,
            'action' => $payload->action,
        ]);

        try {
            // Invoices são geralmente relacionados a subscriptions
            // Buscar a subscription relacionada e atualizar próximo pagamento
            $data = $payload->raw['data'] ?? [];
            $preapprovalId = $data['preapproval_id'] ?? null;

            if ($preapprovalId) {
                $subscription = MercadoPagoSubscription::where('preapproval_id', $preapprovalId)->first();
                
                if ($subscription) {
                    // Atualizar próxima data de pagamento se disponível
                    if (isset($data['next_payment_date'])) {
                        $subscription->next_payment_date = $data['next_payment_date'];
                        $subscription->save();
                    }

                    Log::info('[MercadoPagoWebhookHandler] Invoice processed, subscription updated', [
                        'subscription_id' => $subscription->subscription_id,
                        'invoice_id' => $invoiceId,
                    ]);
                }
            }

            return [
                'processed' => true,
                'type' => 'invoice',
                'resource_id' => $invoiceId,
                'action' => $payload->action,
            ];
        } catch (\Exception $e) {
            Log::error('[MercadoPagoWebhookHandler] Error processing invoice', [
                'invoice_id' => $invoiceId,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }

    /**
     * Extrai business_id do payload (pode vir do external_reference)
     */
    protected function extractBusinessId(WebhookPayloadData $payload): ?int
    {
        $data = $payload->raw['data'] ?? [];
        $externalRef = $data['external_reference'] ?? null;
        
        // Formato esperado: "business_{id}_..."
        if ($externalRef && preg_match('/business_(\d+)/', $externalRef, $matches)) {
            return (int) $matches[1];
        }

        return null;
    }

    protected function handleMerchantOrder(WebhookPayloadData $payload): array
    {
        $orderId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing merchant order webhook', [
            'order_id' => $orderId,
            'action' => $payload->action,
        ]);

        return [
            'processed' => true,
            'type' => 'merchant_order',
            'resource_id' => $orderId,
            'action' => $payload->action,
        ];
    }

    protected function handleUnknown(WebhookPayloadData $payload): array
    {
        Log::warning('[MercadoPagoWebhookHandler] Unknown webhook type', [
            'type' => $payload->type,
            'action' => $payload->action,
            'raw' => $payload->raw,
        ]);

        return [
            'processed' => false,
            'type' => $payload->type,
            'reason' => 'Unknown webhook type',
        ];
    }

    public function validateSignature(string $payload, string $signature, string $requestId): bool
    {
        $secret = Config::get('mercadopago.webhook_secret');

        if (empty($secret)) {
            Log::warning('[MercadoPagoWebhookHandler] Webhook secret not configured, skipping validation');
            return true;
        }

        // Mercado Pago signature format: ts=timestamp,v1=hash
        $parts = [];
        foreach (explode(',', $signature) as $part) {
            [$key, $value] = explode('=', $part, 2);
            $parts[$key] = $value;
        }

        if (! isset($parts['ts']) || ! isset($parts['v1'])) {
            Log::warning('[MercadoPagoWebhookHandler] Invalid signature format');
            return false;
        }

        $manifest = sprintf('%s.%s.%s', $requestId, $parts['ts'], $payload);
        $expectedHash = hash_hmac('sha256', $manifest, $secret);

        $isValid = hash_equals($expectedHash, $parts['v1']);

        if (! $isValid) {
            Log::warning('[MercadoPagoWebhookHandler] Signature validation failed');
        }

        return $isValid;
    }
}
