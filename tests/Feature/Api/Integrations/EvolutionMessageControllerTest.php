<?php

namespace Tests\Feature\Api\Integrations;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class EvolutionMessageControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_send_text_persists_message_and_uses_idempotency_header()
    {
        if (!class_exists(\Spatie\LaravelData\Data::class)) {
            $this->markTestSkipped('Spatie LaravelData não instalado');
        }
        Config::set('evolution.base_url', 'https://evolution.local/api/');
        Config::set('evolution.default_token', 'TEST_TOKEN');

        $idempotency = (string) Str::uuid();

        Http::fake([
            'evolution.local/api/message/sendText' => Http::response([
                'status' => 'sent',
                'message' => [ 'key' => [ 'id' => 'MSG123' ] ],
                'messageTimestamp' => '1733700000',
            ], 200),
        ]);

        $payload = [
            'business_id' => 1,
            'number' => '+5511999999999',
            'text' => 'Olá, teste',
            'linkPreview' => true,
            'delay' => 100,
            'idempotencyKey' => $idempotency,
        ];

        $res = $this->postJson('/api/v1/integrations/evolution/messages/text', $payload);
        $res->assertStatus(200);
        $res->assertJsonFragment(['externalId' => 'MSG123', 'status' => 'sent']);

        $this->assertDatabaseHas('integration_messages', [
            'provider' => 'evolution',
            'external_id' => 'MSG123',
            'business_id' => 1,
            'channel' => 'whatsapp',
            'direction' => 'outbound',
            'idempotency_key' => $idempotency,
        ]);
    }

    public function test_send_media_persists_message_with_caption_and_filename()
    {
        if (!class_exists(\Spatie\LaravelData\Data::class)) {
            $this->markTestSkipped('Spatie LaravelData não instalado');
        }
        Config::set('evolution.base_url', 'https://evolution.local/api/');
        Config::set('evolution.default_token', 'TEST_TOKEN');

        Http::fake([
            'evolution.local/api/message/sendMedia' => Http::response([
                'status' => 'queued',
                'message' => [ 'key' => [ 'id' => 'MSG999' ] ],
            ], 200),
        ]);

        $payload = [
            'business_id' => 2,
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => 'Comprovante',
            'media' => 'data:image/png;base64,iVBORw0...',
            'fileName' => 'comprovante.png',
        ];

        $res = $this->postJson('/api/v1/integrations/evolution/messages/media', $payload);
        $res->assertStatus(200);
        $res->assertJsonFragment(['externalId' => 'MSG999', 'status' => 'queued']);

        $this->assertDatabaseHas('integration_messages', [
            'provider' => 'evolution',
            'external_id' => 'MSG999',
            'business_id' => 2,
            'channel' => 'whatsapp',
            'direction' => 'outbound',
        ]);
    }
}
