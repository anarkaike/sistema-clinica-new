<?php

return [
    'base_url' => env('EVOLUTION_BASE_URL', ''),
    'default_token' => env('EVOLUTION_DEFAULT_TOKEN', ''),
    'timeout' => env('EVOLUTION_TIMEOUT', 15),
    'retry' => [
        'times' => env('EVOLUTION_RETRY_TIMES', 2),
        'sleep' => env('EVOLUTION_RETRY_SLEEP', 200),
    ],
    'idempotency' => [
        'header' => 'X-Request-Id',
    ],
];

