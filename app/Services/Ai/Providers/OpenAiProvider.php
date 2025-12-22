<?php

namespace App\Services\Ai\Providers;

use App\Services\Ai\Contracts\AiProviderInterface;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class OpenAiProvider implements AiProviderInterface
{
    protected string $apiKey;

    protected int $timeout;

    protected int $maxRetries;

    protected string $model;

    public function __construct(?string $apiKey = null, int $timeout = 5, int $maxRetries = 2, string $model = 'gpt-3.5-turbo')
    {
        $this->apiKey = $apiKey ?? config('ai.openai.api_key', '');
        $this->timeout = $timeout;
        $this->maxRetries = $maxRetries;
        $this->model = $model;
    }

    /**
     * Gera uma sugestão de correção para um erro usando a API da OpenAI
     */
    public function suggest(string $error, array $context): ?string
    {
        if (! $this->isAvailable()) {
            return null;
        }

        $prompt = $this->buildPrompt($error, $context);

        try {
            $response = $this->makeRequest($prompt);

            if ($response && isset($response['choices'][0]['message']['content'])) {
                return trim($response['choices'][0]['message']['content']);
            }

            return null;
        } catch (\Throwable $e) {
            Log::debug('[AI] OpenAI provider error', [
                'error' => $e->getMessage(),
                'provider' => 'openai',
            ]);

            return null;
        }
    }

    /**
     * Verifica se o provider está disponível
     */
    public function isAvailable(): bool
    {
        return ! empty($this->apiKey);
    }

    /**
     * Retorna o nome do provider
     */
    public function getName(): string
    {
        return 'openai';
    }

    /**
     * Constrói o prompt para a IA baseado no erro e contexto
     */
    protected function buildPrompt(string $error, array $context): string
    {
        $prompt = "Como um assistente especializado em desenvolvimento Laravel, analise o seguinte erro e forneça uma sugestão clara e concisa de como corrigi-lo.\n\n";
        $prompt .= "Erro: {$error}\n\n";

        if (isset($context['exception'])) {
            $exception = $context['exception'];
            $prompt .= 'Tipo de Exceção: '.get_class($exception)."\n";
            if (method_exists($exception, 'getFile')) {
                $prompt .= "Arquivo: {$exception->getFile()}\n";
            }
            if (method_exists($exception, 'getLine')) {
                $prompt .= "Linha: {$exception->getLine()}\n";
            }
        }

        if (isset($context['trace'])) {
            $trace = is_string($context['trace']) ? $context['trace'] : json_encode($context['trace']);
            $prompt .= "\nStack Trace (primeiras 20 linhas):\n".substr($trace, 0, 1000)."\n";
        }

        $prompt .= "\nForneça uma sugestão prática e direta em português brasileiro sobre como resolver este erro.";

        return $prompt;
    }

    /**
     * Faz a requisição à API da OpenAI
     */
    protected function makeRequest(string $prompt): ?array
    {
        $url = 'https://api.openai.com/v1/chat/completions';

        $attempts = max(0, $this->maxRetries);
        $response = null;

        for ($i = 0; $i <= $attempts; $i++) {
            try {
                $response = Http::timeout($this->timeout)
                    ->withHeaders([
                        'Authorization' => "Bearer {$this->apiKey}",
                        'Content-Type' => 'application/json',
                    ])
                    ->post($url, [
                        'model' => $this->model,
                        'messages' => [
                            [
                                'role' => 'system',
                                'content' => 'Você é um assistente especializado em desenvolvimento Laravel e PHP.',
                            ],
                            [
                                'role' => 'user',
                                'content' => $prompt,
                            ],
                        ],
                        'max_tokens' => 500,
                        'temperature' => 0.7,
                    ]);

                if ($response->successful()) {
                    return $response->json();
                }

                if ($i < $attempts) {
                    usleep(500000); // 0.5 segundos
                }
            } catch (\Throwable $e) {
                if ($i >= $attempts) {
                    throw $e;
                }
                usleep(500000);
            }
        }

        return null;
    }
}
