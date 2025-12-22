<?php

namespace App\Services\Ai\Providers;

use App\Services\Ai\Contracts\AiProviderInterface;

class NullProvider implements AiProviderInterface
{
    /**
     * Retorna null silenciosamente (fallback quando todos os providers falham)
     */
    public function suggest(string $error, array $context): ?string
    {
        return null;
    }

    /**
     * Sempre disponível (mas não faz nada)
     */
    public function isAvailable(): bool
    {
        return true;
    }

    /**
     * Retorna o nome do provider
     */
    public function getName(): string
    {
        return 'null';
    }
}
