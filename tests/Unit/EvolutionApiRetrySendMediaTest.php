<?php

namespace Tests\Unit;

use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Services\Integrations\EvolutionService;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class EvolutionApiRetrySendMediaTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Http::preventStrayRequests();
        Schema::shouldReceive('hasTable')->with('business_integrations')->andReturn(false)->byDefault();
    }

    public function test_message_send_media_retries_on_failure_then_succeeds()
    {
        config()->set('evolution.base_url', 'http://localhost:3000');
        config()->set('evolution.default_token', 'token-xyz');
        config()->set('evolution.retry.times', 2);
        config()->set('evolution.retry.sleep', 0);
        config()->set('evolution.timeout', 5);
        config()->set('evolution.idempotency.header', 'X-Idempotency-Key');

        Http::fake([
            'http://localhost:3000/message/sendMedia/inst1' => Http::sequence()
                ->push(['error' => 'temporary'], 500)
                ->push(['status' => 'sent', 'key' => ['id' => 'MSG777']], 200),
        ]);

        $api = new EvolutionService(1);
        $body = ['number' => '5599', 'mediatype' => 'image', 'mimetype' => 'image/png', 'caption' => 'hi', 'media' => 'https://example.com/a.png', 'fileName' => 'a.png'];
        $res = $api->sendMedia(SendMediaMessageData::from($body + ['idempotencyKey' => 'IDEMP-MEDIA']), 'inst1')->raw;

        $this->assertSame('sent', (string) ($res['status'] ?? ''));
        $this->assertSame('MSG777', (string) ($res['key']['id'] ?? ''));
    }
}
