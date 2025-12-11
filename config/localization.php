<?php

return [
    'models' => [
        'filter' => [
            // When enabled, repositories will return only current & fallback localizations
            'enabled' => env('LOCALIZATION_FILTER_ENABLED', true),
        ],
    ],
    'fallback' => [
        // Fallback locale used when current locale value is missing
        'locale' => env('APP_FALLBACK_LOCALE', 'en'),
    ],
    
    // Available locales in the application
    'available_locales' => [
        'pt_BR' => 'Português (Brasil)',
        'es_ES' => 'Español (España)',
        'en' => 'English (US)',
        'ja_JP' => '日本語 (日本)',
        'zh_CN' => '简体中文 (中国)',
        'fr_FR' => 'Français (France)',
        'it_IT' => 'Italiano (Italia)',
        'de_DE' => 'Deutsch (Deutschland)',
    ],
    
    // Locale mapping between frontend and backend
    'locale_mapping' => [
        'pt-BR' => 'pt_BR',
        'es-ES' => 'es_ES',
        'en-US' => 'en',
        'ja-JP' => 'ja_JP',
        'zh-CN' => 'zh_CN',
        'fr-FR' => 'fr_FR',
        'it-IT' => 'it_IT',
        'de-DE' => 'de_DE',
    ],
];

