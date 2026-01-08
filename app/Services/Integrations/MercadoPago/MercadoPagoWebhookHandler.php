<?php

namespace App\Services\Integrations\MercadoPago;

use App\Services\Integrations\MercadoPago\DTOs\WebhookPayloadData;
use App\Services\Integrations\MercadoPago\Exceptions\MercadoPagoException;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;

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

        // TODO: Fetch payment details and update transaction status
        // $service = MercadoPagoService::global();
        // $payment = $service->getPayment($paymentId);
        // Update transaction in database based on payment status

        return [
            'processed' => true,
            'type' => 'payment',
            'resource_id' => $paymentId,
            'action' => $payload->action,
        ];
    }

    protected function handleSubscription(WebhookPayloadData $payload): array
    {
        $subscriptionId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing subscription webhook', [
            'subscription_id' => $subscriptionId,
            'action' => $payload->action,
        ]);

        // TODO: Update subscription status in database

        return [
            'processed' => true,
            'type' => 'subscription',
            'resource_id' => $subscriptionId,
            'action' => $payload->action,
        ];
    }

    protected function handleInvoice(WebhookPayloadData $payload): array
    {
        $invoiceId = $payload->getResourceId();

        Log::info('[MercadoPagoWebhookHandler] Processing invoice webhook', [
            'invoice_id' => $invoiceId,
            'action' => $payload->action,
        ]);

        // TODO: Update invoice status in database

        return [
            'processed' => true,
            'type' => 'invoice',
            'resource_id' => $invoiceId,
            'action' => $payload->action,
        ];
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
