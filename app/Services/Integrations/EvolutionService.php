<?php

namespace App\Services\Integrations;

use App\Domain\Integrations\Data\MessageResponseData;
use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\SendTextMessageData;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

/**
 * Serviço de alto nível para envio de mensagens via Evolution API.
 * Usa header "apikey" e paths com sufixo de instance.
 */
class EvolutionService
{
    public function __construct(protected int $businessId) {}

    /**
     * Envia mensagem de texto.
     *
     * @param  SendTextMessageData  $data  Campos: number, text, delay?, linkPreview?, quoted?, mentionsEveryOne?, mentioned?, idempotencyKey?
     * @param  string  $instance  Nome da instância Evolution ({{instance}})
     */
    public function sendText(SendTextMessageData $data, string $instance): MessageResponseData
    {
        $response = $this->client($data->idempotencyKey)
            ->post("message/sendText/{$instance}", $data->toArray());

        $body = $response->json();

        return new MessageResponseData(
            externalId: (string) ($body['key']['id'] ?? $body['message']['key']['id'] ?? ''),
            status: (string) ($body['status'] ?? 'unknown'),
            timestamp: isset($body['messageTimestamp']) ? (string) $body['messageTimestamp'] : null,
            raw: $body ?? []
        );
    }

    /**
     * Envia mídia (image|video|document).
     *
     * @param  SendMediaMessageData  $data  Campos: number, mediatype, mimetype, caption, media, fileName, delay?, linkPreview?, quoted?, mentionsEveryOne?, mentioned?, idempotencyKey?
     * @param  string  $instance  Nome da instância Evolution ({{instance}})
     */
    public function sendMedia(SendMediaMessageData $data, string $instance): MessageResponseData
    {
        $response = $this->client($data->idempotencyKey)
            ->post("message/sendMedia/{$instance}", $data->toArray());

        $body = $response->json();

        return new MessageResponseData(
            externalId: (string) ($body['key']['id'] ?? $body['message']['key']['id'] ?? ''),
            status: (string) ($body['status'] ?? 'unknown'),
            timestamp: isset($body['messageTimestamp']) ? (string) $body['messageTimestamp'] : null,
            raw: $body ?? []
        );
    }

    public function sendAudio(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendWhatsAppAudio/{$instance}", $payload);
    }

    public function sendStatus(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendStatus/{$instance}", $payload);
    }

    public function sendSticker(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendSticker/{$instance}", $payload);
    }

    public function sendLocation(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendLocation/{$instance}", $payload);
    }

    public function sendContact(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendContact/{$instance}", $payload);
    }

    public function sendReaction(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendReaction/{$instance}", $payload);
    }

    public function sendPoll(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendPoll/{$instance}", $payload);
    }

    public function sendList(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendList/{$instance}", $payload);
    }

    public function sendButtons(array $payload, string $instance): array
    {
        return $this->sendPayload("message/sendButtons/{$instance}", $payload);
    }

    /**
     * Cria cliente HTTP com baseUrl, header apikey, timeout e retry.
     * Inclui cabeçalho de idempotência quando fornecido.
     */
    protected function client(?string $idempotencyKey = null)
    {
        $baseUrl = Config::get('evolution.base_url');
        $token = $this->resolveToken();
        $times = (int) Config::get('evolution.retry.times');
        $sleep = (int) Config::get('evolution.retry.sleep');
        $timeout = (int) Config::get('evolution.timeout');
        $headerName = (string) Config::get('evolution.idempotency.header');

        $client = Http::baseUrl($baseUrl)
            ->withHeaders(['apikey' => $token])
            ->timeout($timeout)
            ->retry($times, $sleep);

        if ($idempotencyKey) {
            $client = $client->withHeaders([$headerName => $idempotencyKey]);
        }

        return $client;
    }

    protected function sendPayload(string $path, array $payload): array
    {
        $idempotencyKey = $payload['idempotencyKey'] ?? $payload['idempotency_key'] ?? null;
        unset($payload['idempotencyKey'], $payload['idempotency_key']);

        return $this->client($idempotencyKey)
            ->post($path, $payload)
            ->json();
    }

    /**
     * Resolve token da integração Evolution por business.
     * Retorna fallback de config caso não exista registro ativo.
     */
    protected function resolveToken(): string
    {
        if (\Illuminate\Support\Facades\Schema::hasTable('business_integrations')) {
            $row = DB::table('business_integrations')
                ->where('business_id', $this->businessId)
                ->where('provider', 'evolution')
                ->where('status', 'active')
                ->first();

            if ($row && isset($row->credentials)) {
                $credentials = is_array($row->credentials) ? $row->credentials : json_decode($row->credentials, true);
                if (is_array($credentials) && isset($credentials['token'])) {
                    return (string) $credentials['token'];
                }
            }
        }

        return (string) Config::get('evolution.default_token');
    }
}
