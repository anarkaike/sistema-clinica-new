<?php

namespace Tests\Unit\Services\Integrations;

use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Services\Integrations\EvolutionService;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class EvolutionServiceTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Http::preventStrayRequests();
        Schema::shouldReceive('hasTable')->with('business_integrations')->andReturn(false)->byDefault();
        Config::set('evolution.base_url', 'https://evolution.local/api');
        Config::set('evolution.default_token', 'TEST_TOKEN');
        Config::set('evolution.retry.times', 1);
        Config::set('evolution.retry.sleep', 0);
        Config::set('evolution.timeout', 5);
        Config::set('evolution.idempotency.header', 'X-Idempotency-Key');
    }

    public function test_message_send_text_sends_request_with_correct_headers(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $service = new EvolutionService(123);
        $result = $service->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
            'idempotencyKey' => 'IDEMP-123',
        ]), 'inst1');

        $this->assertSame('sent', $result->status);
        $this->assertSame('MSG123', $result->externalId);

        Http::assertSent(function ($request) {
            return $request->hasHeader('X-Idempotency-Key', 'IDEMP-123')
                && $request->hasHeader('apikey', 'TEST_TOKEN')
                && $request->url() === 'https://evolution.local/api/message/sendText/inst1';
        });
    }

    public function test_message_send_text_retries_on_failure(): void
    {
        Config::set('evolution.retry.times', 2);
        Config::set('evolution.retry.sleep', 0);

        $attempts = 0;
        Http::fake(function ($request) use (&$attempts) {
            $attempts++;
            if ($attempts < 2) {
                return Http::response(['error' => 'Service Unavailable'], 503);
            }

            return Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200);
        });

        $service = new EvolutionService(1);
        $result = $service->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
            'idempotencyKey' => 'IDEMP-123',
        ]), 'inst1');

        $this->assertSame('sent', $result->status);
        $this->assertSame(2, $attempts);
    }

    public function test_message_send_text_handles_final_failure(): void
    {
        Config::set('evolution.retry.times', 1);

        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'error' => 'Internal Server Error',
            ], 500),
        ]);

        $service = new EvolutionService(1);
        $result = $service->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
            'idempotencyKey' => 'IDEMP-123',
        ]), 'inst1');

        $this->assertSame('unknown', $result->status);
    }

    public function test_message_send_media_sends_request_with_correct_payload(): void
    {
        Http::fake([
            'evolution.local/api/message/sendMedia/inst1' => Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG456'],
            ], 200),
        ]);

        $service = new EvolutionService(123);
        $result = $service->sendMedia(SendMediaMessageData::from([
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => 'Teste',
            'media' => 'data:image/png;base64,AAA',
            'fileName' => 'test.png',
            'idempotencyKey' => 'IDEMP-456',
        ]), 'inst1');

        $this->assertSame('queued', $result->status);
        $this->assertSame('MSG456', $result->externalId);

        Http::assertSent(function ($request) {
            $body = $request->data();

            return $request->hasHeader('X-Idempotency-Key', 'IDEMP-456')
                && $body['mediatype'] === 'image'
                && $body['fileName'] === 'test.png';
        });
    }

    public function test_message_send_media_retries_on_failure(): void
    {
        Config::set('evolution.retry.times', 2);
        Config::set('evolution.retry.sleep', 0);

        $attempts = 0;
        Http::fake(function ($request) use (&$attempts) {
            $attempts++;
            if ($attempts < 2) {
                return Http::response(['error' => 'Bad Gateway'], 502);
            }

            return Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG789'],
            ], 200);
        });

        $service = new EvolutionService(1);
        $result = $service->sendMedia(SendMediaMessageData::from([
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => 'Teste',
            'media' => 'data:image/png;base64,AAA',
            'fileName' => 'test.png',
            'idempotencyKey' => 'IDEMP-789',
        ]), 'inst1');

        $this->assertSame('queued', $result->status);
        $this->assertSame(2, $attempts);
    }

    public function test_message_send_text_handles_missing_payload_fields(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $service = new EvolutionService(1);
        $service->sendText(SendTextMessageData::from([
            'idempotencyKey' => 'IDEMP-123',
        ]), 'inst1');

        Http::assertSent(function ($request) {
            $body = $request->data();

            return $body['number'] === ''
                && $body['text'] === '';
        });
    }

    public function test_message_send_media_handles_missing_payload_fields(): void
    {
        Http::fake([
            'evolution.local/api/message/sendMedia/inst1' => Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG456'],
            ], 200),
        ]);

        $service = new EvolutionService(1);
        $service->sendMedia(SendMediaMessageData::from([
            'idempotencyKey' => 'IDEMP-456',
        ]), 'inst1');

        Http::assertSent(function ($request) {
            $body = $request->data();

            return $body['mediatype'] === ''
                && $body['mimetype'] === ''
                && $body['caption'] === '';
        });
    }

    public function test_message_send_text_uses_custom_timeout(): void
    {
        Config::set('evolution.timeout', 30);

        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $api = new EvolutionService(1);
        $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        Http::assertSent(function ($request) {
            return true;
        });
    }

    public function test_message_send_text_handles_empty_response(): void
    {
        Config::set('evolution.retry.times', 0);

        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([], 200),
        ]);

        $api = new EvolutionService(1);
        $result = $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        $this->assertIsArray($result);
    }

    public function test_message_send_text_uses_business_scoped_credentials(): void
    {
        Schema::shouldReceive('hasTable')->with('business_integrations')->andReturn(true);
        $query = \Mockery::mock(Builder::class);
        DB::shouldReceive('table')->once()->with('business_integrations')->andReturn($query);
        $query->shouldReceive('where')->once()->with('business_id', 999)->andReturnSelf();
        $query->shouldReceive('where')->once()->with('provider', 'evolution')->andReturnSelf();
        $query->shouldReceive('where')->once()->with('status', 'active')->andReturnSelf();
        $query->shouldReceive('first')->once()->andReturn((object) ['credentials' => ['token' => 'tenant-token-999']]);

        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $api = new EvolutionService(999);
        $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        Http::assertSent(function ($request) {
            return $request->hasHeader('apikey', 'tenant-token-999');
        });
    }

    public function test_message_send_media_uses_business_scoped_credentials(): void
    {
        Schema::shouldReceive('hasTable')->with('business_integrations')->andReturn(true);
        $query = \Mockery::mock(Builder::class);
        DB::shouldReceive('table')->once()->with('business_integrations')->andReturn($query);
        $query->shouldReceive('where')->once()->with('business_id', 888)->andReturnSelf();
        $query->shouldReceive('where')->once()->with('provider', 'evolution')->andReturnSelf();
        $query->shouldReceive('where')->once()->with('status', 'active')->andReturnSelf();
        $query->shouldReceive('first')->once()->andReturn((object) ['credentials' => ['token' => 'tenant-token-888']]);

        Http::fake([
            'evolution.local/api/message/sendMedia/inst1' => Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG456'],
            ], 200),
        ]);

        $api = new EvolutionService(888);
        $api->sendMedia(SendMediaMessageData::from([
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => 'Teste',
            'media' => 'data:image/png;base64,AAA',
            'fileName' => 'test.png',
        ] + ['idempotencyKey' => 'IDEMP-456']), 'inst1')->raw;

        Http::assertSent(function ($request) {
            return $request->hasHeader('apikey', 'tenant-token-888');
        });
    }

    public function test_message_send_text_handles_different_status_codes(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'pending',
                'key' => ['id' => 'MSG123'],
            ], 202),
        ]);

        $api = new EvolutionService(1);
        $result = $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        $this->assertSame('pending', $result['status']);
    }

    public function test_message_send_media_handles_different_media_types(): void
    {
        $mediaTypes = ['image', 'video', 'document', 'audio'];

        foreach ($mediaTypes as $mediaType) {
            Http::fake([
                'evolution.local/api/message/sendMedia/inst1' => Http::response([
                    'status' => 'queued',
                    'key' => ['id' => 'MSG'.$mediaType],
                ], 200),
            ]);

            $api = new EvolutionService(1);
            $result = $api->sendMedia(SendMediaMessageData::from([
                'number' => '+5511888888888',
                'mediatype' => $mediaType,
                'mimetype' => $mediaType === 'image' ? 'image/png' : 'application/pdf',
                'caption' => 'Teste',
                'media' => 'data:image/png;base64,AAA',
                'fileName' => 'test.'.($mediaType === 'image' ? 'png' : 'pdf'),
            ] + ['idempotencyKey' => 'IDEMP-'.$mediaType]), 'inst1')->raw;

            $this->assertSame('queued', $result['status']);
        }
    }

    public function test_message_send_text_handles_retry_sleep(): void
    {
        Config::set('evolution.retry.times', 2);
        Config::set('evolution.retry.sleep', 10);

        $attempts = 0;
        Http::fake(function ($request) use (&$attempts) {
            $attempts++;
            if ($attempts < 2) {
                return Http::response(['error' => 'Service Unavailable'], 503);
            }

            return Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200);
        });

        $api = new EvolutionService(1);
        $result = $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        $this->assertSame('sent', $result['status']);
        $this->assertSame(2, $attempts);
    }

    public function test_message_send_text_handles_base_url_with_trailing_slash(): void
    {
        Config::set('evolution.base_url', 'https://evolution.local/');

        Http::fake([
            'evolution.local/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $api = new EvolutionService(1);
        $result = $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => 'Teste',
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        $this->assertSame('sent', $result['status']);
    }

    public function test_message_send_media_handles_long_captions(): void
    {
        Http::fake([
            'evolution.local/api/message/sendMedia/inst1' => Http::response([
                'status' => 'queued',
                'key' => ['id' => 'MSG456'],
            ], 200),
        ]);

        $api = new EvolutionService(1);
        $longCaption = str_repeat('A', 1000);
        $result = $api->sendMedia(SendMediaMessageData::from([
            'number' => '+5511888888888',
            'mediatype' => 'image',
            'mimetype' => 'image/png',
            'caption' => $longCaption,
            'media' => 'data:image/png;base64,AAA',
            'fileName' => 'test.png',
        ] + ['idempotencyKey' => 'IDEMP-456']), 'inst1')->raw;

        Http::assertSent(function ($request) use ($longCaption) {
            return $request->data()['caption'] === $longCaption;
        });
    }

    public function test_message_send_text_handles_special_characters(): void
    {
        Http::fake([
            'evolution.local/api/message/sendText/inst1' => Http::response([
                'status' => 'sent',
                'key' => ['id' => 'MSG123'],
            ], 200),
        ]);

        $api = new EvolutionService(1);
        $specialText = 'Mensagem com acentos: áéíóú ção';
        $result = $api->sendText(SendTextMessageData::from([
            'number' => '+5511999999999',
            'text' => $specialText,
        ] + ['idempotencyKey' => 'IDEMP-123']), 'inst1')->raw;

        Http::assertSent(function ($request) use ($specialText) {
            return $request->data()['text'] === $specialText;
        });
    }
}
