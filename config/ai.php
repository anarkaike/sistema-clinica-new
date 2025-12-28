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
    | Log Processor Configuration
    |--------------------------------------------------------------------------
    |
    | Configurações específicas para a ferramenta AiLogProcessor.
    |
    */

    'log_processor' => [
        'system_prompt' => 'Você é um especialista em análise de logs de sistemas Laravel 12 + Inertia + Vue 3 + Vite + Postgre. Analise os logs fornecidos e identifique padrões, erros e eventos importantes. Para cada insight, cite explicitamente os trechos de logs que fundamentam sua conclusão.',
        'allow_without_debug' => env('AI_LOG_PROCESSOR_ALLOW_PROD', false),
        'max_chars' => env('AI_LOG_PROCESSOR_MAX_CHARS', 12000),
        'default_levels' => explode(',', env('AI_LOG_PROCESSOR_LEVELS', 'error,warning')),
        'token' => env('AI_LOG_PROCESSOR_TOKEN'),
        'keep_days' => [
            'frontend' => env('AI_LOG_KEEP_DAYS_BROWSER', 2),
            'backend' => env('AI_LOG_KEEP_DAYS_BACKEND', 5),
            'database' => env('AI_LOG_KEEP_DAYS_DATABASE', 5),
        ],
    ],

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
