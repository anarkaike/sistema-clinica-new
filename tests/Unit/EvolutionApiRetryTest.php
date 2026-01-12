<?php

namespace Tests\Unit;

use App\Services\Integrations\EvolutionApi;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class EvolutionApiRetryTest extends TestCase
{
    public function test_message_send_text_retries_on_failure_then_succeeds()
    {
        config()->set('evolution.base_url', 'http://localhost:3000');
        config()->set('evolution.default_token', 'token-xyz');
        config()->set('evolution.retry.times', 1);
        config()->set('evolution.retry.sleep', 0);
        config()->set('evolution.timeout', 5);
        config()->set('evolution.idempotency.header', 'X-Idempotency-Key');

        Http::fake([
            'http://localhost:3000/api/messages/text' => Http::sequence()
                ->push(['error' => 'temporary'], 500)
                ->push(['status' => 'sent', 'key' => ['id' => 'MSG999']], 200),
        ]);

        $api = new EvolutionApi(1);
        $res = $api->messageSendText('inst1', ['number' => '5599', 'text' => 'hello'], 'IDEMP-RETRY');

        $this->assertSame('sent', (string) ($res['status'] ?? ''));
        $this->assertSame('MSG999', (string) ($res['key']['id'] ?? ''));
    }
}
