<?php

namespace App\Support;

use Illuminate\Support\Debug\Dumper;

class DebugWithAi
{
    protected mixed $value;

    protected Dumper $dumper;

    public function __construct(mixed $value)
    {
        $this->value = $value;
        $this->dumper = new Dumper;
    }

    /**
     * Dump do valor (comportamento padrão do debug())
     */
    public function dump(): mixed
    {
        return $this->dumper->dump($this->value);
    }

    /**
     * Gera sugestão de IA para o valor debugado
     */
    public function suggest(): ?string
    {
        if (! config('app.debug') || ! config('ai.enabled', true)) {
            return null;
        }

        $error = is_string($this->value)
            ? $this->value
            : json_encode($this->value, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

        $context = [
            'value' => $this->value,
            'type' => gettype($this->value),
            'class' => is_object($this->value) ? get_class($this->value) : null,
        ];

        return app(\App\Services\Ai\Contracts\AiServiceInterface::class)->suggest($error, $context);
    }

    /**
     * Permite chamar métodos do Dumper original
     */
    public function __call(string $method, array $args): mixed
    {
        if (method_exists($this->dumper, $method)) {
            return $this->dumper->{$method}(...$args);
        }

        // Fallback: faz dump do valor
        return $this->dump();
    }
}
