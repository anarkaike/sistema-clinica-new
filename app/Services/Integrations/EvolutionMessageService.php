<?php

namespace App\Services\Integrations;

use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\SendTextMessageData;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class EvolutionMessageService
{
    public function sendText(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $service = $this->makeEvolutionService($businessId);
        $instance = (string) $validated['instance'];

        $dto = SendTextMessageData::from([
            'number' => (string) $validated['number'],
            'text' => (string) $validated['text'],
            'linkPreview' => $validated['linkPreview'] ?? null,
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
            'mentionsEveryOne' => $validated['mentionsEveryOne'] ?? null,
            'mentioned' => (array) ($validated['mentioned'] ?? []),
            'idempotencyKey' => (string) ($validated['idempotencyKey'] ?? Str::uuid()->toString()),
        ]);

        $response = $service->sendText($dto, $instance);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $response->externalId,
            $dto->number,
            null,
            ['text' => $dto->text],
            $response->status,
            $dto->idempotencyKey,
            $response->raw
        );

        return $response->toArray();
    }

    public function sendMedia(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $service = $this->makeEvolutionService($businessId);
        $instance = (string) $validated['instance'];

        $dto = SendMediaMessageData::from([
            'number' => (string) $validated['number'],
            'mediatype' => (string) $validated['mediatype'],
            'mimetype' => (string) $validated['mimetype'],
            'caption' => (string) ($validated['caption'] ?? ''),
            'media' => (string) $validated['media'],
            'fileName' => (string) $validated['fileName'],
            'linkPreview' => $validated['linkPreview'] ?? null,
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
            'mentionsEveryOne' => $validated['mentionsEveryOne'] ?? null,
            'mentioned' => (array) ($validated['mentioned'] ?? []),
            'idempotencyKey' => (string) ($validated['idempotencyKey'] ?? Str::uuid()->toString()),
        ]);

        $response = $service->sendMedia($dto, $instance);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $response->externalId,
            $dto->number,
            null,
            [
                'caption' => $dto->caption,
                'fileName' => $dto->fileName,
                'mimetype' => $dto->mimetype,
            ],
            $response->status,
            $dto->idempotencyKey,
            $response->raw
        );

        return $response->toArray();
    }

    public function sendAudio(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];

        $body = [
            'number' => (string) $validated['number'],
            'audio' => (string) $validated['audio'],
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
        ];

        $res = $api->messageSendWhatsAppAudio($instance, $body);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $body['number'],
            null,
            ['audio' => $body['audio']],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendStatus(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendStatus($instance, $validated);
        $externalId = $this->resolveExternalId($res);
        $to = isset($validated['statusJidList']) && is_array($validated['statusJidList'])
            ? implode(',', $validated['statusJidList'])
            : null;

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $to,
            null,
            [
                'type' => $validated['type'] ?? null,
                'content' => $validated['content'] ?? null,
                'caption' => $validated['caption'] ?? null,
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendSticker(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $body = [
            'number' => (string) $validated['number'],
            'sticker' => (string) $validated['sticker'],
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
        ];
        $res = $api->messageSendSticker($instance, $body);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $body['number'],
            null,
            ['sticker' => $body['sticker']],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendLocation(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendLocation($instance, $validated);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $validated['number'] ?? null,
            null,
            [
                'name' => $validated['name'] ?? null,
                'address' => $validated['address'] ?? null,
                'latitude' => $validated['latitude'] ?? null,
                'longitude' => $validated['longitude'] ?? null,
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendContact(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $body = [
            'number' => (string) $validated['number'],
            'contact' => (array) $validated['contact'],
        ];
        $res = $api->messageSendContact($instance, $body);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $body['number'],
            null,
            ['contact' => $body['contact']],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendReaction(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendReaction($instance, $validated);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            null,
            null,
            [
                'reaction' => $validated['reaction'] ?? null,
                'key' => $validated['key'] ?? null,
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendPoll(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendPoll($instance, $validated);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $validated['number'] ?? null,
            null,
            [
                'name' => $validated['name'] ?? null,
                'values' => $validated['values'] ?? [],
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendList(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendList($instance, $validated);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $validated['number'] ?? null,
            null,
            [
                'title' => $validated['title'] ?? null,
                'sections' => $validated['sections'] ?? [],
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    public function sendButtons(array $validated): array
    {
        $businessId = (int) $validated['business_id'];
        $api = $this->makeEvolutionApi($businessId);
        $instance = (string) $validated['instance'];
        $res = $api->messageSendButtons($instance, $validated);
        $externalId = $this->resolveExternalId($res);

        $this->persistMessage(
            $businessId,
            'evolution',
            'whatsapp',
            'outbound',
            $externalId,
            $validated['number'] ?? null,
            null,
            [
                'title' => $validated['title'] ?? null,
                'buttons' => $validated['buttons'] ?? [],
            ],
            (string) ($res['status'] ?? 'unknown'),
            '',
            $res
        );

        return $res;
    }

    protected function persistMessage(
        int $businessId,
        string $provider,
        string $channel,
        string $direction,
        string $externalId,
        ?string $to,
        ?string $from,
        array $content,
        string $status,
        string $idempotencyKey,
        array $raw
    ): void {
        if (! $this->canPersist()) {
            return;
        }

        DB::table('integration_messages')->updateOrInsert(
            ['provider' => $provider, 'external_id' => $externalId],
            [
                'business_id' => $businessId,
                'channel' => $channel,
                'direction' => $direction,
                'to' => $to,
                'from' => $from,
                'content' => json_encode($content),
                'status' => $status,
                'idempotency_key' => $idempotencyKey,
                'meta' => json_encode(['raw' => $raw]),
            ]
        );
    }

    protected function canPersist(): bool
    {
        if (DB::getDriverName() === 'sqlite') {
            return false;
        }

        return Schema::hasTable('integration_messages');
    }

    protected function resolveExternalId(array $response): string
    {
        return (string) ($response['key']['id'] ?? $response['message']['key']['id'] ?? '');
    }

    protected function makeEvolutionService(int $businessId): EvolutionService
    {
        return new EvolutionService($businessId);
    }

    protected function makeEvolutionApi(int $businessId): EvolutionApi
    {
        return new EvolutionApi($businessId);
    }
}
