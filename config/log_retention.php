<?php

return [
    'frontend_hours' => (int) env('LOG_RETENTION_FRONTEND_HOURS', 48),
    'backend_hours' => (int) env('LOG_RETENTION_BACKEND_HOURS', 48),
    'database_hours' => (int) env('LOG_RETENTION_DATABASE_HOURS', 48),
];
