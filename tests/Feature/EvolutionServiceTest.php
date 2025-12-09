<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Http;
use Tests\TestCase;
use App\Services\Integrations\EvolutionService;
use App\Domain\Integrations\Data\SendTextMessageData;

class EvolutionServiceTest extends TestCase
{
    public function test_send_text_builds_response()
    {
        if (!class_exists(\Spatie\LaravelData\Data::class)) {
            $this->markTestSkipped('Spatie LaravelData não instalado');
        }
        Http::fake([
            '*' => Http::response([
                'key' => ['id' => 'abc123'],
                'status' => 'sent',
                'messageTimestamp' => '1733740000',
            ], 201),
        ]);

        $service = new EvolutionService(1);
        $dto = new SendTextMessageData(number: '5599999999999', text: 'Olá');
        $response = $service->sendText($dto, 'my-instance');

        $this->assertSame('abc123', $response->externalId);
        $this->assertSame('sent', $response->status);
    }
}
