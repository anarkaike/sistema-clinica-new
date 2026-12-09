<?php

return [
    'enabled' => env('INSIGHTS_ENABLED', true),

    'events_path' => env('INSIGHTS_EVENTS_PATH', storage_path('app/private/telemetry/events')),

    'default_source' => env('INSIGHTS_DEFAULT_SOURCE', 'manual'),
];
