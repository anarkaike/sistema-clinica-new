<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Services\Integrations\EvolutionService;
use App\Services\Integrations\EvolutionApi;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class EvolutionMessageController extends Controller
{
    /**
     * Envia mensagem de texto via Evolution API.
     *
     * Body:
     * - business_id, instance, number, text
     * - opções: delay, linkPreview, quoted, mentionsEveryOne, mentioned, idempotencyKey
     */
    public function sendText(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');

        $dto = SendTextMessageData::from([
            'number' => (string)$request->input('number'),
            'text' => (string)$request->input('text'),
            'linkPreview' => $request->boolean('linkPreview'),
            'delay' => $request->integer('delay'),
            'quoted' => $request->input('quoted'),
            'mentionsEveryOne' => $request->boolean('mentionsEveryOne'),
            'mentioned' => (array)$request->input('mentioned', []),
            'idempotencyKey' => (string)($request->input('idempotencyKey') ?: Str::uuid()->toString()),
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
    public function sendMedia(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');

        $dto = SendMediaMessageData::from([
            'number' => (string)$request->input('number'),
            'mediatype' => (string)$request->input('mediatype'),
            'mimetype' => (string)$request->input('mimetype'),
            'caption' => (string)$request->input('caption'),
            'media' => (string)$request->input('media'),
            'fileName' => (string)$request->input('fileName'),
            'linkPreview' => $request->boolean('linkPreview'),
            'delay' => $request->integer('delay'),
            'quoted' => $request->input('quoted'),
            'mentionsEveryOne' => $request->boolean('mentionsEveryOne'),
            'mentioned' => (array)$request->input('mentioned', []),
            'idempotencyKey' => (string)($request->input('idempotencyKey') ?: Str::uuid()->toString()),
        ]);

        $service = new EvolutionService($businessId);
        $response = $service->sendMedia($dto, $instance);

        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $response->externalId, $dto->number, null, ['caption' => $dto->caption, 'fileName' => $dto->fileName, 'mimetype' => $dto->mimetype], $response->status, $dto->idempotencyKey, $response->raw);

        return response()->json($response->toArray());
    }

    protected function persistMessage(int $businessId, string $provider, string $channel, string $direction, string $externalId, ?string $to, ?string $from, array $content, string $status, string $idempotencyKey, array $raw)
    {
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

    public function sendAudio(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string)$request->input('number'),
            'audio' => (string)$request->input('audio'),
            'delay' => $request->integer('delay'),
            'quoted' => $request->input('quoted'),
        ];
        $res = $api->messageSendWhatsAppAudio($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['audio' => $body['audio']], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendStatus(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['type', 'content', 'caption', 'backgroundColor', 'font', 'allContacts', 'statusJidList']);
        $res = $api->messageSendStatus($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $to = isset($body['statusJidList']) && is_array($body['statusJidList']) ? implode(',', $body['statusJidList']) : null;
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $to, null, ['type' => $body['type'] ?? null, 'content' => $body['content'] ?? null, 'caption' => $body['caption'] ?? null], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendSticker(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string)$request->input('number'),
            'sticker' => (string)$request->input('sticker'),
            'delay' => $request->integer('delay'),
            'quoted' => $request->input('quoted'),
        ];
        $res = $api->messageSendSticker($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['sticker' => $body['sticker']], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendLocation(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'name', 'address', 'latitude', 'longitude', 'delay', 'quoted']);
        $res = $api->messageSendLocation($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['name' => $body['name'] ?? null, 'address' => $body['address'] ?? null, 'latitude' => $body['latitude'] ?? null, 'longitude' => $body['longitude'] ?? null], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendContact(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = [
            'number' => (string)$request->input('number'),
            'contact' => (array)$request->input('contact', []),
        ];
        $res = $api->messageSendContact($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'], null, ['contact' => $body['contact']], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendReaction(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['key', 'reaction']);
        $res = $api->messageSendReaction($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, null, null, ['reaction' => $body['reaction'] ?? null, 'key' => $body['key'] ?? null], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendPoll(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'name', 'selectableCount', 'values', 'delay', 'quoted']);
        $res = $api->messageSendPoll($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['name' => $body['name'] ?? null, 'values' => $body['values'] ?? []], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendList(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'title', 'description', 'buttonText', 'footerText', 'sections', 'delay', 'quoted']);
        $res = $api->messageSendList($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['title' => $body['title'] ?? null, 'sections' => $body['sections'] ?? []], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }

    public function sendButtons(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'title', 'description', 'footer', 'buttons', 'delay', 'quoted']);
        $res = $api->messageSendButtons($instance, $body);
        $externalId = (string)($res['key']['id'] ?? $res['message']['key']['id'] ?? '');
        $this->persistMessage($businessId, 'evolution', 'whatsapp', 'outbound', $externalId, $body['number'] ?? null, null, ['title' => $body['title'] ?? null, 'buttons' => $body['buttons'] ?? []], (string)($res['status'] ?? 'unknown'), '', $res);
        return response()->json($res);
    }
}
