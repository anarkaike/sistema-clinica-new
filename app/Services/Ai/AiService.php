<?php

namespace App\Services\Ai;

use App\Services\Ai\Contracts\AiServiceInterface;

class AiService implements AiServiceInterface
{
    protected AiServiceManager $manager;

    public function __construct(AiServiceManager $manager)
    {
        $this->manager = $manager;
    }

    /**
     * Gera uma sugestão de correção para um erro usando IA
     * Tenta múltiplos providers em ordem de fallback
     */
    public function suggest(string $error, array $context): ?string
    {
        if (! $this->isEnabled()) {
            return null;
        }

        return $this->manager->suggest($error, $context);
    }

    /**
     * Verifica se o serviço de IA está habilitado e disponível
     */
    public function isEnabled(): bool
    {
        if (! config('ai.enabled', false)) {
            return false;
        }

        // Só funciona em modo debug
        if (! config('app.debug', false)) {
            return false;
        }

        return true;
    }
}
