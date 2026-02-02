<?php

namespace Tests\Feature\Webhooks;

use App\Models\Business;
use App\Models\MercadoPagoSubscription;
use App\Services\Integrations\MercadoPago\MercadoPagoService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Mockery;
use Tests\TestCase;

class MercadoPagoWebhookFallbackTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        MercadoPagoService::setFactory(null);
        Mockery::close();
        parent::tearDown();
    }

    public function test_webhook_subscription_fallback_to_api_metadata(): void
    {
        $business = Business::factory()->create();

        // Configurar o Mock do Service para retornar dados da assinatura via API
        MercadoPagoService::setFactory(function ($businessId) use ($business) {
            $mock = Mockery::mock(MercadoPagoService::class);
            
            // Mock para getPreapproval
            $preapprovalData = (object) [
                'id' => 'sub_fallback_123',
                'external_reference' => null, // Sem external_reference aqui também, para forçar check de metadata
                'metadata' => (object) [
                    'business_id' => $business->business_id
                ]
            ];

            $mock->shouldReceive('getPreapproval')
                ->with('sub_fallback_123')
                ->andReturn($preapprovalData);

            return $mock;
        });

        // Payload SEM external_reference
        $payload = [
            'type' => 'subscription',
            'action' => 'subscription.updated',
            'data' => [
                'id' => 'sub_fallback_123',
                // 'external_reference' => removido propositalmente
            ],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'processed' => true,
            'type' => 'subscription',
        ]);

        // Verificar se a assinatura foi criada com o business_id correto obtido via API
        $this->assertDatabaseHas('mercadopago_subscriptions', [
            'preapproval_id' => 'sub_fallback_123',
            'business_id' => $business->business_id,
        ]);
    }

    public function test_webhook_subscription_fallback_to_api_external_reference(): void
    {
        $business = Business::factory()->create();

        // Configurar o Mock do Service
        MercadoPagoService::setFactory(function ($businessId) use ($business) {
            $mock = Mockery::mock(MercadoPagoService::class);
            
            $preapprovalData = (object) [
                'id' => 'sub_fallback_ref_123',
                'external_reference' => "business_{$business->business_id}_subscription_ref",
                'metadata' => null
            ];

            $mock->shouldReceive('getPreapproval')
                ->with('sub_fallback_ref_123')
                ->andReturn($preapprovalData);

            return $mock;
        });

        // Payload SEM external_reference
        $payload = [
            'type' => 'subscription',
            'action' => 'subscription.updated',
            'data' => [
                'id' => 'sub_fallback_ref_123',
            ],
        ];

        $response = $this->postJson('/api/webhooks/mercadopago', $payload);

        $response->assertStatus(200);

        $this->assertDatabaseHas('mercadopago_subscriptions', [
            'preapproval_id' => 'sub_fallback_ref_123',
            'business_id' => $business->business_id,
        ]);
    }
}
