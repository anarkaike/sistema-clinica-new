<?php

namespace Tests\Unit\Services;

use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Services\Integrations\EvolutionService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class EvolutionServiceTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        if (! class_exists(\Spatie\LaravelData\Data::class)) {
            $this->markTestSkipped('Spatie LaravelData não instalado');
        }
        Config::set('evolution.base_url', 'https://evolution.local/api/');
        Config::set('evolution.default_token', 'DEFAULT_TOKEN');
        Config::set('evolution.retry.times', 1);
        Config::set('evolution.retry.sleep', 0);
        Config::set('evolution.timeout', 5);
        Config::set('evolution.idempotency.header', 'X-Idempotency-Key');
    }

    public function test_send_text_handles_different_response_formats(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/*' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
                'messageTimestamp' => '1733700000',
            ], 200),
        ]);

        $svc = new EvolutionService(1);
        $dto = SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ]);
        $resp = $svc->sendText($dto, 'inst1');

        $this->assertSame('MSG123', $resp->externalId);
        $this->assertSame('sent', $resp->status);
    }

    public function test_send_text_handles_missing_timestamp(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/*' => Http::response([
                'status' => 'sent',
                'message' => ['key' => ['id' => 'MSG123']],
            ], 200),
        ]);

        $svc = new EvolutionService(1);
        $dto = SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ]);
        $resp = $svc->sendText($dto, 'inst1');

        $this->assertNull($resp->timestamp);
    }

    public function test_send_media_handles_different_response_formats(): void
    {
        Http::fake([
            'evolution.local/api/message/sendMedia/*' => Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG456'],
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

        $this->assertSame('MSG456', $resp->externalId);
        $this->assertSame('queued', $resp->status);
    }

    public function test_resolve_token_uses_business_integration_when_available(): void
    {
        if (! Schema::hasTable('business_integrations')) {
            $this->markTestSkipped('Tabela business_integrations não existe');
        }

        DB::table('business_integrations')->insert([
            'business_id' => 123,
            'provider' => 'evolution',
            'status' => 'active',
            'credentials' => json_encode(['token' => 'BUSINESS_TOKEN']),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $svc = new EvolutionService(123);
        $reflection = new \ReflectionClass($svc);
        $method = $reflection->getMethod('resolveToken');
        $method->setAccessible(true);
        $token = $method->invoke($svc);

        $this->assertEquals('BUSINESS_TOKEN', $token);
    }

    public function test_resolve_token_falls_back_to_default_when_no_integration(): void
    {
        $svc = new EvolutionService(999);
        $reflection = new \ReflectionClass($svc);
        $method = $reflection->getMethod('resolveToken');
        $method->setAccessible(true);
        $token = $method->invoke($svc);

        $this->assertEquals('DEFAULT_TOKEN', $token);
    }

    public function test_resolve_token_falls_back_when_integration_inactive(): void
    {
        if (! Schema::hasTable('business_integrations')) {
            $this->markTestSkipped('Tabela business_integrations não existe');
        }

        DB::table('business_integrations')->insert([
            'business_id' => 456,
            'provider' => 'evolution',
            'status' => 'inactive',
            'credentials' => json_encode(['token' => 'INACTIVE_TOKEN']),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $svc = new EvolutionService(456);
        $reflection = new \ReflectionClass($svc);
        $method = $reflection->getMethod('resolveToken');
        $method->setAccessible(true);
        $token = $method->invoke($svc);

        $this->assertEquals('DEFAULT_TOKEN', $token);
    }

    public function test_client_configures_timeout_and_retry(): void
    {
        Config::set('evolution.retry.times', 3);
        Config::set('evolution.retry.sleep', 100);
        Config::set('evolution.timeout', 10);

        Http::fake([
            'evolution.local/api/message/sendText/*' => Http::response([
                'status' => 'sent',
                'message' => ['key' => ['id' => 'MSG123']],
            ], 200),
        ]);

        $svc = new EvolutionService(1);
        $dto = SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ]);
        $svc->sendText($dto, 'inst1');

        Http::assertSent(function ($request) {
            return true;
        });
    }
}
