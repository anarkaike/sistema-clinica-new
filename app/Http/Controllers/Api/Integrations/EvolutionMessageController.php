<?php

namespace App\Http\Controllers\Api\Integrations;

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
use App\Http\Traits\ApiResponseTrait;
use App\Services\Integrations\EvolutionMessageService;
use Illuminate\Routing\Controller;

class EvolutionMessageController extends Controller
{
    use ApiResponseTrait;

    public function __construct(private EvolutionMessageService $evolutionMessageService)
    {
    }

    /**
     * Envia mensagem de texto via Evolution API.
     *
     * Body:
     * - business_id, instance, number, text
     * - opções: delay, linkPreview, quoted, mentionsEveryOne, mentioned, idempotencyKey
     */
    public function sendText(SendTextRequest $request)
    {
        try {
            $payload = $this->evolutionMessageService->sendText($request->validated());

            return $this->successResponse($payload);
        } catch (\Throwable $e) {
            report($e);

            return $this->errorResponse(
                __('api.error_occurred'),
                500,
                ['detail' => $e->getMessage()]
            );
        }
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
        try {
            $payload = $this->evolutionMessageService->sendMedia($request->validated());

            return $this->successResponse($payload);
        } catch (\Throwable $e) {
            report($e);

            return $this->errorResponse(
                __('api.error_occurred'),
                500,
                ['detail' => $e->getMessage()]
            );
        }
    }

    protected function persistMessage(int $businessId, string $provider, string $channel, string $direction, string $externalId, ?string $to, ?string $from, array $content, string $status, string $idempotencyKey, array $raw)
    {
        // TODO: Implement persistence
    }

    public function sendAudio(SendAudioRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendAudio($request->validated()));
    }

    public function sendStatus(SendStatusRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendStatus($request->validated()));
    }

    public function sendSticker(SendStickerRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendSticker($request->validated()));
    }

    public function sendLocation(SendLocationRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendLocation($request->validated()));
    }

    public function sendContact(SendContactRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendContact($request->validated()));
    }

    public function sendReaction(SendReactionRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendReaction($request->validated()));
    }

    public function sendPoll(SendPollRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendPoll($request->validated()));
    }

    public function sendList(SendListRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendList($request->validated()));
    }

    public function sendButtons(SendButtonsRequest $request)
    {
        return $this->dispatchRawResponse(fn () => $this->evolutionMessageService->sendButtons($request->validated()));
    }

    protected function dispatchRawResponse(\Closure $callback)
    {
        try {
            $payload = $callback();

            return $this->successResponse($payload);
        } catch (\Throwable $e) {
            report($e);

            return $this->errorResponse(
                __('api.error_occurred'),
                500,
                ['detail' => $e->getMessage()]
            );
        }
    }
}
