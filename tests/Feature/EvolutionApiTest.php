<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Support\Facades\Http;
use App\Services\Integrations\EvolutionApi;

class EvolutionApiTest extends TestCase
{
    public function test_message_send_text_uses_instance_and_apikey_header()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/message/sendText/my-instance', (string) $request->url());
                $this->assertTrue($request->hasHeader('apikey'));
                return Http::response(['status' => 'sent', 'key' => ['id' => 'xyz']], 201);
            },
        ]);

        $api = new EvolutionApi(1);
        $res = $api->messageSendText('my-instance', ['number' => '5599', 'text' => 'Oi']);
        $this->assertSame('sent', $res['status']);
    }

    public function test_webhook_set_endpoint_exists()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/webhook/set/my-instance', (string) $request->url());
                return Http::response(['ok' => true], 200);
            },
        ]);

        $api = new EvolutionApi(1);
        $res = $api->webhookSet('my-instance', ['webhook' => ['enabled' => true, 'url' => 'https://example.com']]);
        $this->assertTrue($res['ok']);
    }

    public function test_chatwoot_set_endpoint_exists()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/chatwoot/set/my-instance', (string) $request->url());
                return Http::response(['ok' => true], 200);
            },
        ]);

        $api = new EvolutionApi(1);
        $res = $api->chatwootSet('my-instance', ['enabled' => true, 'accountId' => '1', 'token' => 'TOKEN', 'url' => 'https://chatwoot.com']);
        $this->assertTrue($res['ok']);
    }

    public function test_typebot_start_endpoint_exists()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/typebot/start/my-instance', (string) $request->url());
                return Http::response(['started' => true], 200);
            },
        ]);

        $api = new EvolutionApi(1);
        $res = $api->typebotStart('my-instance', ['url' => 'https://bot.example', 'typebot' => 'flow', 'remoteJid' => '5599@s.whatsapp.net']);
        $this->assertTrue($res['started']);
    }
}
