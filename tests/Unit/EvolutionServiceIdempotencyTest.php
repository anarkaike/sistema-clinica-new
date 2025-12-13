<?php

namespace Tests\Unit;

use App\Services\Integrations\EvolutionApi;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class EvolutionServiceIdempotencyTest extends TestCase
{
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

        $api = new EvolutionApi(1);
        $res = $api->messageSendText('inst1', ['number' => '5599', 'text' => 'hello'], 'IDEMP-123');

        $this->assertSame('MSG123', (string) ($res['key']['id'] ?? ''));
        $this->assertSame('sent', (string) ($res['status'] ?? ''));
        $this->assertArrayHasKey('X-Idempotency-Key', $captured['headers']);
        $this->assertArrayHasKey('apikey', $captured['headers']);
        $this->assertSame(['IDEMP-123'], (array) $captured['headers']['X-Idempotency-Key']);
        $this->assertSame(['token-xyz'], (array) $captured['headers']['apikey']);
    }
}
