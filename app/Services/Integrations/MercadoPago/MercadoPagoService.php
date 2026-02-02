<?php

namespace App\Services\Integrations\MercadoPago;

use App\Services\Integrations\MercadoPago\DTOs\PaymentRequestData;
use App\Services\Integrations\MercadoPago\DTOs\PaymentResponseData;
use App\Services\Integrations\MercadoPago\DTOs\PreferenceData;
use App\Services\Integrations\MercadoPago\Exceptions\MercadoPagoException;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use MercadoPago\Client\Common\RequestOptions;
use MercadoPago\Client\Payment\PaymentClient;
use MercadoPago\Client\Preference\PreferenceClient;
use MercadoPago\Exceptions\MPApiException;

class MercadoPagoService
{
    protected MercadoPagoClient $client;
    protected static $factory;

    public function __construct(MercadoPagoClient $client)
    {
        $this->client = $client;
    }

    public static function setFactory(?callable $factory): void
    {
        self::$factory = $factory;
    }

    public static function forBusiness(int $businessId): self
    {
        if (self::$factory) {
            return (self::$factory)($businessId);
        }
        return new self(MercadoPagoClient::forBusiness($businessId));
    }

    public static function global(): self
    {
        if (self::$factory) {
            return (self::$factory)(null);
        }
        return new self(MercadoPagoClient::global());
    }

    public function getPayment(string $id): PaymentResponseData
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $paymentClient = new PaymentClient();

        try {
            $payment = $paymentClient->get($id);

            return PaymentResponseData::fromMercadoPagoResponse($payment);

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Get payment failed', [
                'id' => $id,
                'status_code' => $e->getApiResponse()->getStatusCode(),
                'content' => $e->getApiResponse()->getContent(),
            ]);

            throw new MercadoPagoException(
                'Get payment failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function getPreapproval(string $id): object
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $client = new PreApprovalClient();

        try {
            $preapproval = $client->get($id);

            return $preapproval;

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Get preapproval failed', [
                'id' => $id,
                'status_code' => $e->getApiResponse()->getStatusCode(),
                'content' => $e->getApiResponse()->getContent(),
            ]);

            throw new MercadoPagoException(
                'Get preapproval failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function createPayment(PaymentRequestData $data): PaymentResponseData
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $paymentClient = new PaymentClient();

        try {
            $requestOptions = new RequestOptions();

            if ($data->idempotencyKey) {
                $requestOptions->setCustomHeaders([
                    'X-Idempotency-Key' => $data->idempotencyKey,
                ]);
            }

            $request = $data->toMercadoPagoRequest();

            if (! isset($request['statement_descriptor'])) {
                $request['statement_descriptor'] = Config::get('mercadopago.statement_descriptor');
            }

            Log::info('[MercadoPagoService] Creating payment', [
                'business_id' => $this->client->getBusinessId(),
                'amount' => $data->amount,
                'external_reference' => $data->externalReference,
            ]);

            $payment = $paymentClient->create($request, $requestOptions);

            Log::info('[MercadoPagoService] Payment created', [
                'payment_id' => $payment->id,
                'status' => $payment->status,
            ]);

            return PaymentResponseData::fromMercadoPagoResponse($payment);

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Payment creation failed', [
                'status_code' => $e->getApiResponse()->getStatusCode(),
                'content' => $e->getApiResponse()->getContent(),
            ]);

            throw new MercadoPagoException(
                'Payment creation failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function createPreference(PreferenceData $data): object
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $preferenceClient = new PreferenceClient();

        try {
            $request = $data->toMercadoPagoRequest();

            if (! isset($request['notification_url'])) {
                $request['notification_url'] = $this->client->getWebhookUrl();
            }

            Log::info('[MercadoPagoService] Creating preference', [
                'business_id' => $this->client->getBusinessId(),
                'external_reference' => $data->externalReference,
            ]);

            $preference = $preferenceClient->create($request);

            Log::info('[MercadoPagoService] Preference created', [
                'preference_id' => $preference->id,
                'init_point' => $preference->init_point,
            ]);

            return $preference;

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Preference creation failed', [
                'status_code' => $e->getApiResponse()->getStatusCode(),
                'content' => $e->getApiResponse()->getContent(),
            ]);

            throw new MercadoPagoException(
                'Preference creation failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function refundPayment(string $paymentId, ?float $amount = null): object
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $paymentClient = new PaymentClient();

        try {
            Log::info('[MercadoPagoService] Refunding payment', [
                'payment_id' => $paymentId,
                'amount' => $amount,
            ]);

            $refund = $paymentClient->refund((int) $paymentId, $amount);

            Log::info('[MercadoPagoService] Payment refunded', [
                'payment_id' => $paymentId,
                'refund_id' => $refund->id ?? null,
            ]);

            return $refund;

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Refund failed', [
                'payment_id' => $paymentId,
                'status_code' => $e->getApiResponse()->getStatusCode(),
            ]);

            throw new MercadoPagoException(
                'Refund failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function cancelPayment(string $paymentId): PaymentResponseData
    {
        if (! $this->client->isConfigured()) {
            throw new MercadoPagoException('Mercado Pago client is not configured');
        }

        $paymentClient = new PaymentClient();

        try {
            Log::info('[MercadoPagoService] Cancelling payment', [
                'payment_id' => $paymentId,
            ]);

            $payment = $paymentClient->cancel((int) $paymentId);

            Log::info('[MercadoPagoService] Payment cancelled', [
                'payment_id' => $paymentId,
                'status' => $payment->status,
            ]);

            return PaymentResponseData::fromMercadoPagoResponse($payment);

        } catch (MPApiException $e) {
            Log::error('[MercadoPagoService] Cancel failed', [
                'payment_id' => $paymentId,
                'status_code' => $e->getApiResponse()->getStatusCode(),
            ]);

            throw new MercadoPagoException(
                'Cancel failed: '.$e->getMessage(),
                $e->getApiResponse()->getStatusCode(),
                $e
            );
        }
    }

    public function getClient(): MercadoPagoClient
    {
        return $this->client;
    }

    public function getPublicKey(): ?string
    {
        return $this->client->getPublicKey();
    }
}
