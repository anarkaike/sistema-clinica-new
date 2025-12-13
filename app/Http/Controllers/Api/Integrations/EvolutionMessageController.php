<?php

namespace App\Http\Controllers\Api\Integrations;

use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Http\Requests\Integrations\Evolution\Message\SendAudioRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendButtonsRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendContactRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendListRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendLocationRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendMediaRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendPollRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendReactionRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendStatusRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendStickerRequest;
use App\Http\Requests\Integrations\Evolution\Message\SendTextRequest;
use App\Services\Integrations\EvolutionApi;
use App\Services\Integrations\EvolutionService;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class EvolutionMessageController extends Controller
{
    /**
     * Envia mensagem de texto via Evolution API.
     *
     * Body:
     * - business_id, instance, number, text
     * - opções: delay, linkPreview, quoted, mentionsEveryOne, mentioned, idempotencyKey
     */
    public function sendText(SendTextRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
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

        $service = new EvolutionService($businessId);
        $response = $service->sendText($dto, $instance);

        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $response->externalId, $dto->number, null, ['text' => $dto->text], $response->status, $dto->idempotencyKey, $response->raw);

        return response()->json($response->toArray());
    }

    /**
     * Envia mídia (imagem, vídeo, documento) via Evolution API.
     *
     * Body:
     * - business_id, instance, number, mediatype, mimetype, caption, media, fileName
     * - opções: delay, linkPreview, quoted, mentionsEveryOne, mentioned, idempotencyKey
     */
    public function sendMedia(SendMediaRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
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

        $service = new EvolutionService($businessId);
        $response = $service->sendMedia($dto, $instance);

        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $response->externalId, $dto->number, null, ['caption' => $dto->caption, 'fileName' => $dto->fileName, 'mimetype' => $dto->mimetype], $response->status, $dto->idempotencyKey, $response->raw);

        return response()->json($response->toArray());
    }

    protected function persistMessage(int $businessId, string $provider, string $channel, string $direction, string $externalId, ?string $to, ?string $from, array $content, string $status, string $idempotencyKey, array $raw)
    {
        if (\Illuminate\Support\Facades\DB::getDriverName() === 'sqlite') {
            return;
        }
        if (\Illuminate\Support\Facades\Schema::hasTable('integration_messages')) {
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
    }

    public function sendAudio(SendAudioRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string) $validated['number'],
            'audio' => (string) $validated['audio'],
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
        ];
        $res = $api->messageSendWhatsAppAudio($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['audio' => $body['audio']], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendStatus(SendStatusRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendStatus($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $to = isset($body['statusJidList']) && is_array($body['statusJidList']) ? implode(',', $body['statusJidList']) : null;
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $to, null, ['type' => $body['type'] ?? null, 'content' => $body['content'] ?? null, 'caption' => $body['caption'] ?? null], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendSticker(SendStickerRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string) $validated['number'],
            'sticker' => (string) $validated['sticker'],
            'delay' => $validated['delay'] ?? null,
            'quoted' => $validated['quoted'] ?? null,
        ];
        $res = $api->messageSendSticker($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['sticker' => $body['sticker']], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendLocation(SendLocationRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendLocation($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['name' => $body['name'] ?? null, 'address' => $body['address'] ?? null, 'latitude' => $body['latitude'] ?? null, 'longitude' => $body['longitude'] ?? null], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendContact(SendContactRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string) $validated['number'],
            'contact' => (array) $validated['contact'],
        ];
        $res = $api->messageSendContact($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['contact' => $body['contact']], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendReaction(SendReactionRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendReaction($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, null, null, ['reaction' => $body['reaction'] ?? null, 'key' => $body['key'] ?? null], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendPoll(SendPollRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendPoll($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['name' => $body['name'] ?? null, 'values' => $body['values'] ?? []], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendList(SendListRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendList($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['title' => $body['title'] ?? null, 'sections' => $body['sections'] ?? []], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }

    public function sendButtons(SendButtonsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) $validated['business_id'];
        $instance = (string) $validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $validated;
        $res = $api->messageSendButtons($instance, $body);
        $externalId = (string) ($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['title' => $body['title'] ?? null, 'buttons' => $body['buttons'] ?? []], (string) ($res['status'] ?? 'unknown'), '', $res);

        return response()->json($res);
    }
}
