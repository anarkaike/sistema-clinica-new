<?php

namespace App\Webhooks\Evolution;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Arr;

class ProcessEvolutionWebhookJob
{
    public function __construct(public object $webhookCall)
    {
    }
    public function handle(): void
    {
        $payload = $this->webhookCall->payload ?? [];
        $businessId = (int)Arr::get($payload, 'business_id', 0);
        $type = (string)Arr::get($payload, 'type', 'message');
        $externalEventId = (string)Arr::get($payload, 'event_id', Arr::get($payload, 'message.key.id', ''));
        $externalMessageId = (string)Arr::get($payload, 'message.key.id', '');
        $status = (string)Arr::get($payload, 'status', Arr::get($payload, 'message.status', ''));

        $inserted = DB::table('integration_events')->updateOrInsert(
            ['provider' => 'evolution', 'external_event_id' => $externalEventId],
            [
                'business_id' => $businessId,
                'type' => $type,
                'payload' => json_encode($payload),
                'status' => 'processed',
            ]
        );

        if ($externalMessageId !== '') {
            DB::table('integration_messages')->where([
                ['provider', '=', 'evolution'],
                ['external_id', '=', $externalMessageId],
            ])->update([
                'status' => $status ?: 'received',
            ]);
        }
    }
}
