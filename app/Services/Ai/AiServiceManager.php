<?php

namespace App\Services\Ai;

use App\Services\Ai\Contracts\AiProviderInterface;
use App\Services\Ai\Factory\AiProviderFactory;
use Illuminate\Support\Facades\Log;

class AiServiceManager
{
    /**
     * Array de providers na ordem de fallback
     *
     * @var array<AiProviderInterface>
     */
    protected array $providers = [];

    /**
     * Constrói o manager e inicializa os providers
     */
    public function __construct()
    {
        $this->providers = AiProviderFactory::createAll();
    }

    /**
     * Tenta gerar uma sugestão usando os providers em ordem de fallback
     * Implementa Strategy Pattern: tenta cada provider até encontrar um que funcione
     *
     * @param  string  $error  Mensagem ou descrição do erro
     * @param  array  $context  Contexto adicional
     * @return string|null Sugestão gerada ou null se todos falharem
     */
    public function suggest(string $error, array $context): ?string
    {
        foreach ($this->providers as $provider) {
            if (! $provider->isAvailable()) {
                continue;
            }

            try {
                $suggestion = $provider->suggest($error, $context);

                if ($suggestion !== null && $suggestion !== '') {
                    Log::debug('[AI] Sugestão gerada com sucesso', [
                        'provider' => $provider->getName(),
                        'error' => substr($error, 0, 100),
                    ]);

                    return $suggestion;
                }
            } catch (\Throwable $e) {
                Log::debug('[AI] Provider falhou, tentando próximo', [
                    'provider' => $provider->getName(),
                    'error' => $e->getMessage(),
                ]);

                continue;
            }
        }

        Log::debug('[AI] Todos os providers falharam ao gerar sugestão');

        return null;
    }

    /**
     * Retorna a lista de providers configurados
     *
     * @return array<AiProviderInterface>
     */
    public function getProviders(): array
    {
        return $this->providers;
    }

    /**
     * Adiciona um provider customizado à lista
     */
    public function addProvider(AiProviderInterface $provider): void
    {
        $this->providers[] = $provider;
    }
}
