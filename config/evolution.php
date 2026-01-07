<?php

return [
    'base_url' => env('EVOLUTION_BASE_URL', 'https://evolution.local/api/'),
    'default_token' => env('EVOLUTION_DEFAULT_TOKEN', 'TEST_TOKEN'),
    'default_instance' => env('EVOLUTION_DEFAULT_INSTANCE', 'default'),
    'timeout' => env('EVOLUTION_TIMEOUT', 10),
    'retry' => [
        'times' => env('EVOLUTION_RETRY_TIMES', 1),
        'sleep' => env('EVOLUTION_RETRY_SLEEP', 0),
    ],
    'idempotency' => [
        'header' => env('EVOLUTION_IDEMPOTENCY_HEADER', 'X-Idempotency-Key'),
    ],
];
