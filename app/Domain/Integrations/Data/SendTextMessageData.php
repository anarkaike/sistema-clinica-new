<?php

namespace App\Domain\Integrations\Data;

/**
 * DTO para envio de mensagem de texto pelo Evolution API.
 *
 * Campos suportados (conforme coleção Postman):
 * - number: JID/telefone com DDI
 * - text: conteúdo textual
 * - delay: atraso em ms antes do envio
 * - linkPreview: habilita prévia de link
 * - quoted: resposta a mensagem específica (key.id ou payload completo)
 * - mentionsEveryOne: menciona todos
 * - mentioned: lista de números mencionados
 * - idempotencyKey: chave única para idempotência
 */
class SendTextMessageData
{
    public function __construct(
        public string $number,
        public string $text,
        public ?bool $linkPreview = null,
        public ?int $delay = null,
        public ?array $quoted = null,
        public ?bool $mentionsEveryOne = null,
        public ?array $mentioned = null,
        public ?string $idempotencyKey = null,
    ) {
    }

    public static function from(array $payload): self
    {
        return new self(
            (string)($payload['number'] ?? ''),
            (string)($payload['text'] ?? ''),
            isset($payload['linkPreview']) ? (bool)$payload['linkPreview'] : null,
            isset($payload['delay']) ? (int)$payload['delay'] : null,
            isset($payload['quoted']) ? (array)$payload['quoted'] : null,
            isset($payload['mentionsEveryOne']) ? (bool)$payload['mentionsEveryOne'] : null,
            isset($payload['mentioned']) ? (array)$payload['mentioned'] : null,
            isset($payload['idempotencyKey']) ? (string)$payload['idempotencyKey'] : null,
        );
    }

    public function toArray(): array
    {
        return [
            'number' => $this->number,
            'text' => $this->text,
            'linkPreview' => $this->linkPreview,
            'delay' => $this->delay,
            'quoted' => $this->quoted,
            'mentionsEveryOne' => $this->mentionsEveryOne,
            'mentioned' => $this->mentioned,
        ];
    }
}
