<?php

namespace App\Services\Integrations\MercadoPago;

use App\Models\BusinessIntegration;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use MercadoPago\MercadoPagoConfig;

class MercadoPagoClient
{
    protected ?int $businessId = null;

    protected ?string $accessToken = null;

    protected bool $configured = false;

    public function __construct(?int $businessId = null)
    {
        $this->businessId = $businessId;
        $this->configure();
    }

    public static function forBusiness(int $businessId): self
    {
        return new self($businessId);
    }

    public static function global(): self
    {
        return new self(null);
    }

    public function configure(): self
    {
        $this->accessToken = $this->resolveAccessToken();

        if ($this->accessToken) {
            MercadoPagoConfig::setAccessToken($this->accessToken);

            if (Config::get('mercadopago.sandbox', true)) {
                MercadoPagoConfig::setRuntimeEnviroment(MercadoPagoConfig::LOCAL);
            }

            $this->configured = true;
        }

        return $this;
    }

    public function getAccessToken(): ?string
    {
        return $this->accessToken;
    }

    public function isConfigured(): bool
    {
        return $this->configured && ! empty($this->accessToken);
    }

    public function getBusinessId(): ?int
    {
        return $this->businessId;
    }

    public function isUsingTenantCredentials(): bool
    {
        if (! $this->businessId) {
            return false;
        }

        return $this->hasTenantCredentials();
    }

    protected function resolveAccessToken(): ?string
    {
        if ($this->businessId) {
            $tenantToken = $this->resolveTenantToken();
            if ($tenantToken) {
                Log::debug('[MercadoPagoClient] Using tenant credentials', [
                    'business_id' => $this->businessId,
                ]);

                return $tenantToken;
            }
        }

        Log::debug('[MercadoPagoClient] Using global credentials', [
            'business_id' => $this->businessId,
        ]);

        return Config::get('mercadopago.access_token');
    }

    protected function resolveTenantToken(): ?string
    {
        $integration = BusinessIntegration::query()
            ->forBusiness($this->businessId)
            ->provider('mercadopago')
            ->active()
            ->first();

        if (! $integration) {
            return null;
        }

        return $integration->getCredential('access_token');
    }

    protected function hasTenantCredentials(): bool
    {
        return BusinessIntegration::query()
            ->forBusiness($this->businessId)
            ->provider('mercadopago')
            ->active()
            ->exists();
    }

    public function getPublicKey(): ?string
    {
        if ($this->businessId) {
            $integration = BusinessIntegration::query()
                ->forBusiness($this->businessId)
                ->provider('mercadopago')
                ->active()
                ->first();

            if ($integration) {
                return $integration->getCredential('public_key');
            }
        }

        return Config::get('mercadopago.public_key');
    }

    public function getWebhookUrl(): ?string
    {
        if ($this->businessId) {
            $integration = BusinessIntegration::query()
                ->forBusiness($this->businessId)
                ->provider('mercadopago')
                ->active()
                ->first();

            if ($integration && $integration->webhook_url) {
                return $integration->webhook_url;
            }
        }

        return Config::get('mercadopago.notification_url');
    }
}
