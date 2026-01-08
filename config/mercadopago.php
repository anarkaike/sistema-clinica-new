<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Mercado Pago Credentials (SaaS Owner / Global)
    |--------------------------------------------------------------------------
    |
    | Credenciais globais usadas quando o tenant não possui credenciais próprias.
    | Para tenants com credenciais próprias, usar tabela business_integrations.
    |
    */
    'access_token' => env('MP_ACCESS_TOKEN'),
    'public_key' => env('MP_PUBLIC_KEY'),
    'client_id' => env('MP_CLIENT_ID'),
    'client_secret' => env('MP_CLIENT_SECRET'),

    /*
    |--------------------------------------------------------------------------
    | Environment
    |--------------------------------------------------------------------------
    |
    | Define se está em modo sandbox (testes) ou produção.
    |
    */
    'sandbox' => env('MP_SANDBOX', true),

    /*
    |--------------------------------------------------------------------------
    | Webhooks
    |--------------------------------------------------------------------------
    |
    | Configurações para recebimento de notificações do Mercado Pago.
    |
    */
    'webhook_secret' => env('MP_WEBHOOK_SECRET'),
    'notification_url' => env('MP_NOTIFICATION_URL'),

    /*
    |--------------------------------------------------------------------------
    | HTTP Client Settings
    |--------------------------------------------------------------------------
    |
    | Configurações de timeout e retry para chamadas à API.
    |
    */
    'timeout' => env('MP_TIMEOUT', 30),
    'retry' => [
        'times' => env('MP_RETRY_TIMES', 3),
        'sleep' => env('MP_RETRY_SLEEP', 1000),
    ],

    /*
    |--------------------------------------------------------------------------
    | Idempotency
    |--------------------------------------------------------------------------
    |
    | Header usado para garantir idempotência nas requisições.
    |
    */
    'idempotency' => [
        'header' => 'X-Idempotency-Key',
    ],

    /*
    |--------------------------------------------------------------------------
    | Currency
    |--------------------------------------------------------------------------
    |
    | Moeda padrão para transações.
    |
    */
    'currency' => env('MP_CURRENCY', 'BRL'),

    /*
    |--------------------------------------------------------------------------
    | Statement Descriptor
    |--------------------------------------------------------------------------
    |
    | Nome que aparece na fatura do cartão do cliente.
    |
    */
    'statement_descriptor' => env('MP_STATEMENT_DESCRIPTOR', 'Alpha Clinics'),
];
