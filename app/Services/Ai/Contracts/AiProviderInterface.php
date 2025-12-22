<?php

namespace App\Services\Ai\Contracts;

interface AiProviderInterface
{
    /**
     * Gera uma sugestão de correção para um erro usando IA
     *
     * @param  string  $error  Mensagem ou descrição do erro
     * @param  array  $context  Contexto adicional (exceção, stack trace, etc.)
     * @return string|null Sugestão gerada pela IA ou null em caso de falha
     */
    public function suggest(string $error, array $context): ?string;

    /**
     * Verifica se o provider está disponível (configurado e funcionando)
     */
    public function isAvailable(): bool;

    /**
     * Retorna o nome do provider para identificação
     */
    public function getName(): string;
}
