<?php

namespace Tests\Unit;

use App\Services\Integrations\EvolutionApi;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class EvolutionApiRetrySendMediaTest extends TestCase
{
    public function test_message_send_media_retries_on_failure_then_succeeds()
    {
        config()->set('evolution.base_url', 'http://localhost:3000');
        config()->set('evolution.default_token', 'token-xyz');
        config()->set('evolution.retry.times', 1);
        config()->set('evolution.retry.sleep', 0);
        config()->set('evolution.timeout', 5);
        config()->set('evolution.idempotency.header', 'X-Idempotency-Key');

        Http::fake([
            'http://localhost:3000/api/messages/media' => Http::sequence()
                ->push(['error' => 'temporary'], 500)
                ->push(['status' => 'sent', 'key' => ['id' => 'MSG777']], 200),
        ]);

        $api = new EvolutionApi(1);
        $body = ['number' => '5599', 'mediatype' => 'image', 'mimetype' => 'image/png', 'caption' => 'hi', 'media' => 'https://example.com/a.png', 'fileName' => 'a.png'];
        $res = $api->messageSendMedia('inst1', $body, 'IDEMP-MEDIA');

        $this->assertSame('sent', (string) ($res['status'] ?? ''));
        $this->assertSame('MSG777', (string) ($res['key']['id'] ?? ''));
    }
}
