<?php

namespace App\Services\Ai\Contracts;

interface AiServiceInterface
{
    /**
     * Gera uma sugestão de correção para um erro usando IA
     * Tenta múltiplos providers em ordem de fallback
     *
     * @param  string  $error  Mensagem ou descrição do erro
     * @param  array  $context  Contexto adicional (exceção, stack trace, etc.)
     * @return string|null Sugestão gerada pela IA ou null se todos os providers falharem
     */
    public function suggest(string $error, array $context): ?string;

    /**
     * Verifica se o serviço de IA está habilitado e disponível
     */
    public function isEnabled(): bool;
}
