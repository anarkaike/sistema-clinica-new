<?php

return [
    'enabled' => env('INSIGHTS_ENABLED', true),

    'events_path' => env('INSIGHTS_EVENTS_PATH', base_path('.ai-doc/data/analysis/insights/events')),

    'default_source' => env('INSIGHTS_DEFAULT_SOURCE', 'manual'),
];
