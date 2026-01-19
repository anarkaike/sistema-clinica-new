<?php

namespace Tests\Feature\Webhooks;

use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class MercadoPagoWebhookTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_webhook_endpoint_accepts_payment_notification(): void
    {
        $business = Business::factory()->create();
        
        $payload = [
            'type' => 'payment',
            'action' => 'payment.created',
            'data' => [
                'id' => '123456789',
                'external_reference' => "business_{$business->business_id}_payment_123",
            ],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'processed' => true,
            'type' => 'payment',
            'resource_id' => '123456789',
        ]);
    }

    public function test_webhook_endpoint_handles_subscription_notification(): void
    {
        $business = Business::factory()->create();
        $payload = [
            'type' => 'subscription',
            'action' => 'subscription.updated',
            'data' => [
                'id' => 'sub_123',
                'external_reference' => "business_{$business->business_id}_subscription_123",
            ],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'processed' => true,
            'type' => 'subscription',
        ]);
    }

    public function test_webhook_endpoint_handles_unknown_type(): void
    {
        $payload = [
            'type' => 'unknown_type',
            'action' => 'some.action',
            'data' => [
                'id' => 'xyz',
            ],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'processed' => false,
            'type' => 'unknown_type',
            'reason' => 'Unknown webhook type',
        ]);
    }

    public function test_webhook_endpoint_rejects_invalid_signature(): void
    {
        config(['mercadopago.webhook_secret' => 'test_secret']);

        $payload = [
            'type' => 'payment',
            'action' => 'payment.created',
            'data' => ['id' => '123'],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload, [
            'x-signature' => 'ts=123,v1=invalid_hash',
            'x-request-id' => 'req_123',
        ]);

        $response->assertStatus(401);
        $response->assertJson([
            'error' => 'Invalid signature',
        ]);
    }

    public function test_webhook_endpoint_accepts_valid_signature(): void
    {
        $business = Business::factory()->create();
        $secret = 'test_webhook_secret';
        config(['mercadopago.webhook_secret' => $secret]);

        $payload = json_encode([
            'type' => 'payment',
            'action' => 'payment.created',
            'data' => [
                'id' => '123',
                'external_reference' => "business_{$business->business_id}_payment_123",
            ],
        ]);

        $requestId = 'req_456';
        $timestamp = time();
        $manifest = sprintf('%s.%s.%s', $requestId, $timestamp, $payload);
        $hash = hash_hmac('sha256', $manifest, $secret);
        $signature = sprintf('ts=%s,v1=%s', $timestamp, $hash);

        $response = $this->call(
            'POST',
            '/api/webhooks/mercadopago',
            [],
            [],
            [],
            [
                'CONTENT_TYPE' => 'application/json',
                'HTTP_X_SIGNATURE' => $signature,
                'HTTP_X_REQUEST_ID' => $requestId,
            ],
            $payload
        );

        $response->assertStatus(200);
    }

    public function test_webhook_endpoint_skips_validation_when_no_secret_configured(): void
    {
        $business = Business::factory()->create();
        config(['mercadopago.webhook_secret' => null]);

        $payload = [
            'type' => 'payment',
            'action' => 'payment.created',
            'data' => [
                'id' => '123456789',
                'external_reference' => "business_{$business->business_id}_payment_123",
            ],
        ];

        // dump('Payload being sent:', $payload);

        $response = $this->postJson('/api/webhooks/mercadopago', $payload, [
            'x-signature' => 'ts=123,v1=any_hash',
            'x-request-id' => 'req_123',
        ]);

        $response->assertStatus(200);
    }
}
