<?php

namespace App\Domain\Integrations\Mail\ValueObjects;

class SendEmailData
{
    /**
     * @param  EmailRecipient  $from
     * @param  EmailRecipient[]  $to
     * @param  EmailRecipient[]  $cc
     * @param  EmailRecipient[]  $bcc
     * @param  PersonalizationData[]  $personalizations
     * @param  Attachment[]  $attachments
     */
    public function __construct(
        public readonly EmailRecipient $from,
        public readonly array $to,
        public readonly ?string $subject = null,
        public readonly ?string $text = null,
        public readonly ?string $html = null,
        public readonly array $cc = [],
        public readonly array $bcc = [],
        public readonly ?EmailRecipient $replyTo = null,
        public readonly ?string $templateId = null,
        public readonly array $tags = [],
        public readonly array $personalizations = [],
        public readonly ?int $sendAt = null,
        public readonly bool $precedenceBulk = false,
        public readonly ?string $inReplyTo = null,
        public readonly array $references = [],
        public readonly array $settings = [],
        public readonly array $headers = [],
        public readonly array $listUnsubscribe = [],
        public readonly array $attachments = [],
    ) {
    }
}
