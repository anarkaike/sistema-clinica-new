<?php

use App\Support\DebugWithAi;

if (! function_exists('ai_suggest')) {
    /**
     * Helper function para gerar sugestões de correção usando IA
     *
     * @param  string  $error  Mensagem ou descrição do erro
     * @param  array  $context  Contexto adicional (exceção, stack trace, etc.)
     * @return string|null Sugestão gerada pela IA ou null se todos os providers falharem
     */
    function ai_suggest(string $error, array $context = []): ?string
    {
        return app(\App\Services\Ai\Contracts\AiServiceInterface::class)->suggest($error, $context);
    }
}

if (! function_exists('debug_ai')) {
    /**
     * Helper function que estende debug() com método suggest() para IA
     *
     * Uso: debug_ai($variable)->suggest()
     *
     * Alternativa: use ai_suggest($error, $context) diretamente
     */
    function debug_ai(mixed $value): DebugWithAi
    {
        return new DebugWithAi($value);
    }
}
