<?php

namespace Tests\Unit;

use App\Domain\Integrations\Data\SendTextMessageData;
use App\Services\Integrations\EvolutionService;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class EvolutionServiceIdempotencyTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Http::preventStrayRequests();
        Schema::shouldReceive('hasTable')->with('business_integrations')->andReturn(false)->byDefault();
    }

    public function test_send_text_uses_idempotency_and_apikey_headers()
    {
        config()->set('evolution.base_url', 'http://localhost');
        config()->set('evolution.default_token', 'token-xyz');
        config()->set('evolution.retry.times', 0);
        config()->set('evolution.retry.sleep', 0);
        config()->set('evolution.timeout', 5);
        config()->set('evolution.idempotency.header', 'X-Idempotency-Key');

        $captured = [];
        Http::fake([
            '*' => function ($request) use (&$captured) {
                $captured['headers'] = $request->headers();

                return Http::response(['status' => 'sent', 'key' => ['id' => 'MSG123']], 200);
            },
        ]);

        $api = new EvolutionService(1);
        $res = $api->sendText(SendTextMessageData::from(['number' => '5599', 'text' => 'hello'] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        $this->assertSame('MSG123', (string) ($res['key']['id'] ?? ''));
        $this->assertSame('sent', (string) ($res['status'] ?? ''));
        $this->assertArrayHasKey('X-Idempotency-Key', $captured['headers']);
        $this->assertArrayHasKey('apikey', $captured['headers']);
        $this->assertSame(['IDEMP-123'], (array) $captured['headers']['X-Idempotency-Key']);
        $this->assertSame(['token-xyz'], (array) $captured['headers']['apikey']);
    }
}
