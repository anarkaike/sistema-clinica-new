<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Audit Logging
    |--------------------------------------------------------------------------
    |
    | Quando habilitado nas policies que usam LogsAuthorizationFailures, as falhas são registradas na tabela
    | authorization_failures para análise e auditoria posterior.
    |
    | Em desenvolvimento (debug=true), audit logging é SEMPRE ativo.
    | Em produção, respeita essa configuração via environment variable.
    |
    | AUTHORIZATION_AUDIT_LOGGING_ENABLED=true
    |
    */
    'audit_logging_enabled' => env('AUTHORIZATION_AUDIT_LOGGING_ENABLED', false),

    /*
    |--------------------------------------------------------------------------
    | Roles e Permissões (Extensível para P2+)
    |--------------------------------------------------------------------------
    |
    | Estrutura para role-based access control além de multi-tenancy.
    | Cada role pode ter um conjunto de permissões associadas.
    |
    */
    'roles' => [
        'admin' => [
            'view:any',
            'create:any',
            'update:any',
            'delete:any',
        ],
        'member' => [
            'view:own',
            'create:own',
            'update:own',
        ],
        'guest' => [
            'view:public',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Permissões por Modelo (Extensível para P2+)
    |--------------------------------------------------------------------------
    |
    | Define quais abilities são permitidas por modelo e role.
    |
    */
    'model_permissions' => [
        'Appointment' => ['viewAny', 'view', 'create', 'update', 'delete', 'restore'],
        'User' => ['viewAny', 'view', 'create', 'update', 'delete', 'restore'],
        'Business' => ['viewAny', 'view', 'create', 'update', 'delete', 'restore'],
    ],
];
