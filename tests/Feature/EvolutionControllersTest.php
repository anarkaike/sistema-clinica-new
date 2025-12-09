<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Support\Facades\Http;

class EvolutionControllersTest extends TestCase
{
    public function test_send_audio_route()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/message/sendWhatsAppAudio/my-instance', (string)$request->url());
                return Http::response(['status' => 'sent', 'key' => ['id' => 'MSG123']], 200);
            }
        ]);

        $res = $this->postJson('/api/v1/integrations/evolution/messages/audio', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'number' => '5599',
            'audio' => 'https://example.com/audio.mp3'
        ]);

        $res->assertStatus(200)->assertJson(['status' => 'sent']);
    }

    public function test_send_text_validation_fails_when_missing_number()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/messages/text', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'text' => 'Olá'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['number']);
    }

    public function test_template_create_validation_category_enum()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/templates/create', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'name' => 'hello_world',
            'category' => 'INVALID',
            'language' => 'en_US',
            'components' => []
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['category']);
    }

    public function test_instance_set_presence_requires_enum()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/instance/setPresence', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'presence' => 'invalid'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['presence']);
    }

    public function test_template_create_route()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/template/create/my-instance', (string)$request->url());
                return Http::response(['ok' => true], 200);
            }
        ]);

        $res = $this->postJson('/api/v1/integrations/evolution/templates/create', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'name' => 'hello_world',
            'category' => 'UTILITY',
            'language' => 'en_US',
            'components' => [
                ['type' => 'BODY', 'text' => 'Hello']
            ]
        ]);

        $res->assertStatus(200)->assertJson(['ok' => true]);
    }

    public function test_instance_connect_route()
    {
        Http::fake([
            '*' => function ($request) {
                $this->assertStringContainsString('/instance/connect/my-instance', (string)$request->url());
                return Http::response(['base64' => '...'], 200);
            }
        ]);

        $res = $this->getJson('/api/v1/integrations/evolution/instance/connect?business_id=1&instance=my-instance');

        $res->assertStatus(200)->assertJsonStructure(['base64']);
    }
}
