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
];

