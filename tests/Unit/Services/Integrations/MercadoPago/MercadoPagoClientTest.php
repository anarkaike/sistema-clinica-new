<?php

namespace Tests\Unit\Services\Integrations\MercadoPago;

use App\Models\Business;
use App\Models\BusinessIntegration;
use App\Services\Integrations\MercadoPago\MercadoPagoClient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class MercadoPagoClientTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_global_client_uses_env_credentials(): void
    {
        config(['mercadopago.access_token' => 'TEST_GLOBAL_TOKEN']);

        $client = MercadoPagoClient::global();

        $this->assertNull($client->getBusinessId());
        $this->assertSame('TEST_GLOBAL_TOKEN', $client->getAccessToken());
        $this->assertFalse($client->isUsingTenantCredentials());
    }

    public function test_business_client_falls_back_to_global_when_no_integration(): void
    {
        config(['mercadopago.access_token' => 'FALLBACK_TOKEN']);

        $client = MercadoPagoClient::forBusiness(999);

        $this->assertSame(999, $client->getBusinessId());
        $this->assertSame('FALLBACK_TOKEN', $client->getAccessToken());
        $this->assertFalse($client->isUsingTenantCredentials());
    }

    public function test_business_client_uses_tenant_credentials_when_available(): void
    {
        config(['mercadopago.access_token' => 'GLOBAL_TOKEN']);

        $business = Business::factory()->create();

        BusinessIntegration::create([
            'business_id' => $business->business_id,
            'provider' => 'mercadopago',
            'status' => 'active',
            'credentials' => [
                'access_token' => 'TENANT_TOKEN',
                'public_key' => 'TENANT_PUBLIC_KEY',
            ],
        ]);

        $client = MercadoPagoClient::forBusiness($business->business_id);

        $this->assertSame($business->business_id, $client->getBusinessId());
        $this->assertSame('TENANT_TOKEN', $client->getAccessToken());
        $this->assertTrue($client->isUsingTenantCredentials());
    }

    public function test_inactive_integration_falls_back_to_global(): void
    {
        config(['mercadopago.access_token' => 'GLOBAL_TOKEN']);

        $business = Business::factory()->create();

        BusinessIntegration::create([
            'business_id' => $business->business_id,
            'provider' => 'mercadopago',
            'status' => 'inactive',
            'credentials' => [
                'access_token' => 'INACTIVE_TOKEN',
            ],
        ]);

        $client = MercadoPagoClient::forBusiness($business->business_id);

        $this->assertSame('GLOBAL_TOKEN', $client->getAccessToken());
        $this->assertFalse($client->isUsingTenantCredentials());
    }

    public function test_get_public_key_from_tenant(): void
    {
        config(['mercadopago.public_key' => 'GLOBAL_PUBLIC_KEY']);

        $business = Business::factory()->create();

        BusinessIntegration::create([
            'business_id' => $business->business_id,
            'provider' => 'mercadopago',
            'status' => 'active',
            'credentials' => [
                'access_token' => 'TOKEN',
                'public_key' => 'TENANT_PUBLIC_KEY',
            ],
        ]);

        $client = MercadoPagoClient::forBusiness($business->business_id);

        $this->assertSame('TENANT_PUBLIC_KEY', $client->getPublicKey());
    }

    public function test_get_webhook_url_from_tenant(): void
    {
        config(['mercadopago.notification_url' => 'https://global.example.com/webhook']);

        $business = Business::factory()->create();

        BusinessIntegration::create([
            'business_id' => $business->business_id,
            'provider' => 'mercadopago',
            'status' => 'active',
            'credentials' => ['access_token' => 'TOKEN'],
            'webhook_url' => 'https://tenant.example.com/webhook',
        ]);

        $client = MercadoPagoClient::forBusiness($business->business_id);

        $this->assertSame('https://tenant.example.com/webhook', $client->getWebhookUrl());
    }

    public function test_is_configured_returns_false_when_no_token(): void
    {
        config(['mercadopago.access_token' => null]);

        $client = MercadoPagoClient::global();

        $this->assertFalse($client->isConfigured());
    }

    public function test_is_configured_returns_true_when_token_exists(): void
    {
        config(['mercadopago.access_token' => 'VALID_TOKEN']);

        $client = MercadoPagoClient::global();

        $this->assertTrue($client->isConfigured());
    }
}
