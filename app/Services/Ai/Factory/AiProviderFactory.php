<?php

namespace App\Services\Ai\Factory;

use App\Services\Ai\Contracts\AiProviderInterface;
use App\Services\Ai\Providers\GeminiProvider;
use App\Services\Ai\Providers\NullProvider;
use App\Services\Ai\Providers\OpenAiProvider;
use InvalidArgumentException;

class AiProviderFactory
{
    /**
     * Cria uma instância de provider baseado no nome
     *
     * @param  string  $provider  Nome do provider (gemini, openai, null)
     *
     * @throws InvalidArgumentException
     */
    public static function create(string $provider): AiProviderInterface
    {
        return match (strtolower($provider)) {
            'gemini' => new GeminiProvider(
                apiKey: config('ai.gemini.api_key'),
                timeout: config('ai.timeout', 5),
                maxRetries: config('ai.max_retries', 2)
            ),
            'openai' => new OpenAiProvider(
                apiKey: config('ai.openai.api_key'),
                timeout: config('ai.timeout', 5),
                maxRetries: config('ai.max_retries', 2),
                model: config('ai.openai.model', 'gpt-3.5-turbo')
            ),
            'null' => new NullProvider,
            default => throw new InvalidArgumentException("Provider '{$provider}' não é suportado."),
        };
    }

    /**
     * Cria todos os providers configurados na ordem de fallback
     *
     * @return array<AiProviderInterface>
     */
    public static function createAll(): array
    {
        $providers = config('ai.providers', ['gemini', 'openai']);
        $instances = [];

        foreach ($providers as $provider) {
            try {
                $instances[] = self::create($provider);
            } catch (InvalidArgumentException $e) {
                // Ignora providers inválidos
                continue;
            }
        }

        // Sempre adiciona NullProvider como último fallback
        $instances[] = new NullProvider;

        return $instances;
    }
}
