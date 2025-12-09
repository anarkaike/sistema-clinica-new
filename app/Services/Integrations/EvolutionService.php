<?php

namespace App\Services\Integrations;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use App\Domain\Integrations\Data\SendTextMessageData;
use App\Domain\Integrations\Data\SendMediaMessageData;
use App\Domain\Integrations\Data\MessageResponseData;

/**
 * Serviço de alto nível para envio de mensagens via Evolution API.
 * Usa header "apikey" e paths com sufixo de instance.
 */
class EvolutionService
{
    public function __construct(protected int $businessId)
    {
    }

    /**
     * Envia mensagem de texto.
     *
     * @param SendTextMessageData $data Campos: number, text, delay?, linkPreview?, quoted?, mentionsEveryOne?, mentioned?, idempotencyKey?
     * @param string $instance Nome da instância Evolution ({{instance}})
     * @return MessageResponseData
     */
    public function sendText(SendTextMessageData $data, string $instance): MessageResponseData
    {
        $response = $this->client($data->idempotencyKey)
            ->post("message/sendText/{$instance}", $data->toArray());

        $body = $response->json();

        return new MessageResponseData(
            externalId: (string)($body['key']['id'] ?? $body['message']['key']['id'] ?? ''),
            status: (string)($body['status'] ?? 'unknown'),
            timestamp: isset($body['messageTimestamp']) ? (string)$body['messageTimestamp'] : null,
            raw: $body ?? []
        );
    }

    /**
     * Envia mídia (image|video|document).
     *
     * @param SendMediaMessageData $data Campos: number, mediatype, mimetype, caption, media, fileName, delay?, linkPreview?, quoted?, mentionsEveryOne?, mentioned?, idempotencyKey?
     * @param string $instance Nome da instância Evolution ({{instance}})
     * @return MessageResponseData
     */
    public function sendMedia(SendMediaMessageData $data, string $instance): MessageResponseData
    {
        $response = $this->client($data->idempotencyKey)
            ->post("message/sendMedia/{$instance}", $data->toArray());

        $body = $response->json();

        return new MessageResponseData(
            externalId: (string)($body['key']['id'] ?? $body['message']['key']['id'] ?? ''),
            status: (string)($body['status'] ?? 'unknown'),
            timestamp: isset($body['messageTimestamp']) ? (string)$body['messageTimestamp'] : null,
            raw: $body ?? []
        );
    }

    /**
     * Cria cliente HTTP com baseUrl, header apikey, timeout e retry.
     * Inclui cabeçalho de idempotência quando fornecido.
     */
    protected function client(?string $idempotencyKey = null)
    {
        $baseUrl = Config::get('evolution.base_url');
        $token = $this->resolveToken();
        $times = (int)Config::get('evolution.retry.times');
        $sleep = (int)Config::get('evolution.retry.sleep');
        $timeout = (int)Config::get('evolution.timeout');
        $headerName = (string)Config::get('evolution.idempotency.header');

        $client = Http::baseUrl($baseUrl)
            ->withHeaders(['apikey' => $token])
            ->timeout($timeout)
            ->retry($times, $sleep);

        if ($idempotencyKey) {
            $client = $client->withHeaders([$headerName => $idempotencyKey]);
        }

        return $client;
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
                    return (string)$credentials['token'];
                }
            }
        }

        return (string)Config::get('evolution.default_token');
    }
}
