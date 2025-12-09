<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Support\Facades\DB;
use App\Webhooks\Evolution\ProcessEvolutionWebhookJob;

class EvolutionWebhookTest extends TestCase
{
    public function test_process_webhook_persists_event()
    {
        if (!class_exists(\Spatie\WebhookClient\Jobs\ProcessWebhookJob::class)) {
            $this->markTestSkipped('Spatie WebhookClient não instalado');
        }
        $payload = [
            'business_id' => 1,
            'type' => 'message',
            'event_id' => 'evt_1',
            'message' => ['key' => ['id' => 'msg_1']],
            'status' => 'received',
        ];

        $job = new ProcessEvolutionWebhookJob((object)['payload' => $payload]);
        $job->handle();

        $exists = DB::table('integration_events')->where('external_event_id', 'evt_1')->exists();
        $this->assertTrue($exists);
    }
}
