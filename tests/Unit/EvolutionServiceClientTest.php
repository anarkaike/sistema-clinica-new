<?php

namespace Tests\Unit;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Config;
use App\Services\Integrations\EvolutionService;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Domain\Integrations\Data\SendMediaMessageData;

class EvolutionServiceClientTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        if (!class_exists(\Spatie\LaravelData\Data::class)) {
            $this->markTestSkipped('Spatie LaravelData não instalado');
        }
        Config::set('evolution.base_url', 'https://evolution.local/api/');
        Config::set('evolution.default_token', 'TEST_TOKEN');
        Config::set('evolution.retry.times', 1);
        Config::set('evolution.retry.sleep', 0);
        Config::set('evolution.timeout', 5);
        Config::set('evolution.idempotency.header', 'X-Idempotency-Key');
    }

    public function test_send_text_uses_apikey_and_idempotency_header()
    {
        Http::fake([
            'evolution.local/api/message/sendText/*' => Http::response([
                'status' => 'sent',
                'message' => [ 'key' => [ 'id' => 'MSG123' ] ],
                'messageTimestamp' => '1733700000',
            ], 200),
        ]);

        $svc = new EvolutionService(1);
        $dto = SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Olá',
            'idempotencyKey' => 'IDEMP-123',
        ]);
        $resp = $svc->sendText($dto, 'inst1');

        $this->assertSame('MSG123', $resp->externalId);
        $this->assertSame('sent', $resp->status);

        Http::assertSent(function ($request) {
            return $request->hasHeader('apikey', 'TEST_TOKEN')
                && $request->hasHeader('X-Idempotency-Key', 'IDEMP-123');
        });
    }

    public function test_send_media_without_idempotency_header()
    {
        Http::fake([
            'evolution.local/api/message/sendMedia/*' => Http::response([
                'status' => 'queued',
                'message' => [ 'key' => [ 'id' => 'MSG999' ] ],
            ], 200),
        ]);

        $svc = new EvolutionService(1);
        $dto = SendMediaMessageData::from([
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => 'Teste',
            'media' => 'data:image/png;base64,AAA',
            'fileName' => 't.png',
        ]);
        $resp = $svc->sendMedia($dto, 'inst1');

        $this->assertSame('MSG999', $resp->externalId);
        $this->assertSame('queued', $resp->status);

        Http::assertSent(function ($request) {
            return $request->hasHeader('apikey', 'TEST_TOKEN')
                && !$request->hasHeader('X-Idempotency-Key');
        });
    }
}
