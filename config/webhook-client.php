<?php

return [
    'configs' => [
        [
            'name' => 'evolution',
            'signing_secret' => env('EVOLUTION_WEBHOOK_SECRET', ''),
            'signature_header_name' => env('EVOLUTION_WEBHOOK_SIGNATURE_HEADER', 'X-Signature'),
            'signature_validator' => App\Support\EvolutionWebhookSignatureValidator::class,
            'webhook_profile' => Spatie\WebhookClient\WebhookProfile\ProcessEverythingWebhookProfile::class,
            'webhook_response' => Spatie\WebhookClient\WebhookResponse\DefaultRespondsTo::class,
            'process_webhook_job' => App\Webhooks\Evolution\ProcessEvolutionWebhookJob::class,
        ],
    ],
];

