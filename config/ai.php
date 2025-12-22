<?php

return [
    /*
    |--------------------------------------------------------------------------
    | AI Service Enabled
    |--------------------------------------------------------------------------
    |
    | Habilita ou desabilita o serviço de IA para sugestões de erros.
    | O serviço só funciona quando APP_DEBUG=true, independente desta configuração.
    |
    */

    'enabled' => env('AI_ENABLED', true),

    /*
    |--------------------------------------------------------------------------
    | Providers Configuration
    |--------------------------------------------------------------------------
    |
    | Define a ordem dos providers que serão tentados em caso de fallback.
    | A ordem importa: o primeiro será tentado primeiro, e assim por diante.
    |
    */

    'providers' => [
        'gemini',
        'openai',
    ],

    /*
    |--------------------------------------------------------------------------
    | Timeout Configuration
    |--------------------------------------------------------------------------
    |
    | Timeout em segundos para requisições aos providers de IA.
    |
    */

    'timeout' => env('AI_TIMEOUT', 5),

    /*
    |--------------------------------------------------------------------------
    | Max Retries
    |--------------------------------------------------------------------------
    |
    | Número máximo de tentativas em caso de falha na requisição.
    |
    */

    'max_retries' => env('AI_MAX_RETRIES', 2),

    /*
    |--------------------------------------------------------------------------
    | Gemini Configuration
    |--------------------------------------------------------------------------
    |
    | Configurações específicas para o provider Gemini.
    |
    */

    'gemini' => [
        'api_key' => env('AI_GEMINI_API_KEY', ''),
    ],

    /*
    |--------------------------------------------------------------------------
    | OpenAI Configuration
    |--------------------------------------------------------------------------
    |
    | Configurações específicas para o provider OpenAI.
    |
    */

    'openai' => [
        'api_key' => env('AI_OPENAI_API_KEY', ''),
        'model' => env('AI_OPENAI_MODEL', 'gpt-3.5-turbo'),
    ],
];
