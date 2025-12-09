<?php

namespace App\Domain\Integrations\Data;

/**
 * DTO para envio de mídia (imagem, vídeo, documento) pelo Evolution API.
 *
 * Campos suportados:
 * - number: JID/telefone
 * - mediatype: image|video|document
 * - mimetype: ex.: image/png
 * - caption: legenda
 * - media: URL ou base64
 * - fileName: nome do arquivo
 * - delay: atraso em ms
 * - quoted: resposta a mensagem
 * - mentionsEveryOne: menciona todos
 * - mentioned: lista de números mencionados
 * - idempotencyKey: chave única para idempotência
 */
class SendMediaMessageData
{
    public function __construct(
        public string $number,
        public string $mediatype,
        public string $mimetype,
        public string $caption,
        public string $media,
        public string $fileName,
        public ?int $delay = null,
        public ?bool $linkPreview = null,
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
            (string)($payload['mediatype'] ?? ''),
            (string)($payload['mimetype'] ?? ''),
            (string)($payload['caption'] ?? ''),
            (string)($payload['media'] ?? ''),
            (string)($payload['fileName'] ?? ''),
            isset($payload['delay']) ? (int)$payload['delay'] : null,
            isset($payload['linkPreview']) ? (bool)$payload['linkPreview'] : null,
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
            'mediatype' => $this->mediatype,
            'mimetype' => $this->mimetype,
            'caption' => $this->caption,
            'media' => $this->media,
            'fileName' => $this->fileName,
            'delay' => $this->delay,
            'linkPreview' => $this->linkPreview,
            'quoted' => $this->quoted,
            'mentionsEveryOne' => $this->mentionsEveryOne,
            'mentioned' => $this->mentioned,
        ];
    }
}
