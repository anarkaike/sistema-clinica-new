<?php

use Illuminate\Support\Facades\Route;
use Orion\Facades\Orion;

// Health check endpoint without tenant middleware
Route::get('ping', fn () => response()->json(['ok' => true, 'timestamp' => now()->toISOString()]));

// Webhooks (sem autenticação - validação por assinatura)
Route::post('webhooks/mercadopago', \App\Http\Controllers\Api\Webhooks\MercadoPagoWebhookController::class)
    ->withoutMiddleware([
        \App\Http\Middleware\EnsureAuthenticated::class,
        'auth:sanctum',
        \App\Http\Middleware\TenantRequestContext::class,
    ]);

// Restrições globais de parâmetros para evitar SQL injection em IDs
Route::pattern('api_key', '[0-9]+');
Route::pattern('api_key_id', '[0-9]+');
Route::pattern('business_unit', '[0-9]+');
Route::pattern('business', '[0-9]+');
Route::pattern('user', '[0-9]+');
Route::pattern('patient', '[0-9]+');
Route::pattern('service', '[0-9]+');
Route::pattern('sale', '[0-9]+');
Route::pattern('transaction', '[0-9]+');
Route::pattern('appointment', '[0-9]+');
Route::pattern('membership', '[0-9]+');
Route::pattern('role', '[0-9]+');
Route::pattern('permission', '[0-9]+');
Route::pattern('doc', '[0-9]+');
Route::pattern('lookup', '[0-9]+');

// Rotas de teste E2E (apenas em ambiente local/testing)
// Estas rotas não requerem autenticação e são apenas para testes
if (app()->environment(['local', 'testing'])) {
    Route::post('test/users/create', [\App\Http\Controllers\Test\TestUserController::class, 'createUser']);
    Route::post('test/users/delete-by-email', [\App\Http\Controllers\Test\TestUserController::class, 'deleteUserByEmail']);
    Route::delete('test/users/{id}', [\App\Http\Controllers\Test\TestUserController::class, 'deleteUserById']);
    Route::post('test/businesses/create', [\App\Http\Controllers\Test\TestBusinessController::class, 'createBusiness']);
    Route::delete('test/businesses/{id}', [\App\Http\Controllers\Test\TestBusinessController::class, 'deleteBusinessById']);
    Route::post('test/memberships/create', [\App\Http\Controllers\Test\TestMembershipController::class, 'createMembership']);
    Route::delete('test/memberships/{id}', [\App\Http\Controllers\Test\TestMembershipController::class, 'deleteMembershipById']);
    Route::post('test/changelog/reset', [\App\Http\Controllers\Test\TestChangelogController::class, 'resetViews']);
    Route::post('test/patients/create', [\App\Http\Controllers\Test\TestPatientController::class, 'createPatient']);
    Route::put('test/patients/{id}', [\App\Http\Controllers\Test\TestPatientController::class, 'updatePatient']);
    Route::delete('test/patients/{id}', [\App\Http\Controllers\Test\TestPatientController::class, 'deletePatient']);
}

// Endpoints públicos de docs fora do middleware para evitar 403 em testes
Route::get('v1/docs', fn () => response()->file(public_path('openapi.json')))
    ->withoutMiddleware([
        \App\Http\Middleware\EnsureAuthenticated::class,
        'auth:sanctum',
        \App\Http\Middleware\TenantRequestContext::class,
        \App\Http\Middleware\LocaleMiddleware::class,
    ]);

Route::get('v1/docs/ui', fn () => response()->file(public_path('swagger.html')))
    ->withoutMiddleware([
        \App\Http\Middleware\EnsureAuthenticated::class,
        'auth:sanctum',
        \App\Http\Middleware\TenantRequestContext::class,
        \App\Http\Middleware\LocaleMiddleware::class,
    ]);

Route::get('v1/docs/error', fn () => response()->json([
    'type' => 'about:blank',
    'title' => 'Error',
    'status' => 500,
    'detail' => 'Mensagem de erro',
    'request_id' => 'uuid',
    'tenant_id' => 1,
]));
Route::get('v1/docs/headers', fn () => response()->json([
    'X-Request-Id' => 'UUID opcional para correlação',
    'X-Business-Id' => 'Identificador do tenant para filtro multi-tenant',
    'Authorization' => 'Bearer <token> para rotas autenticadas',
]));

// Alias sem prefixo /api para compatibilidade com testes
Route::post('v1/auth/register-business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])
    ->middleware([\App\Http\Middleware\ApiAuditLogger::class]);
Route::post('v1/auth/register-user', [\App\Http\Controllers\Auth\UserRegistrationController::class, 'store'])
    ->middleware([\App\Http\Middleware\ApiAuditLogger::class]);

Route::middleware(['api'])->group(function () {
    // Alias públicos de sync (sem autenticação) para testes e bootstrap
    Route::get('users/sync', [\App\Http\Controllers\Api\UserController::class, 'sync']);
    Route::post('users/check-email', [\App\Http\Controllers\Api\UserController::class, 'checkEmail']);
    Route::get('services/sync', [\App\Http\Controllers\Api\ServiceController::class, 'sync']);
    Route::get('api-keys/sync', [\App\Http\Controllers\Api\ApiKeyController::class, 'sync']);

    Route::post('auth/login', [\App\Http\Controllers\Api\AuthController::class, 'token'])->middleware('throttle:login');
    Route::post('v1/auth/token', [\App\Http\Controllers\Api\AuthController::class, 'token'])->middleware('throttle:login');
    Route::post('v1/auth/register-business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])
        ->middleware(['apiAuditLogger', 'throttle:registration']);
    Route::post('v1/auth/register-user', [\App\Http\Controllers\Auth\UserRegistrationController::class, 'store'])
        ->middleware(['apiAuditLogger', 'throttle:registration']);
    Route::post('v1/auth/forgot-password', [\App\Http\Controllers\Api\PasswordResetController::class, 'request'])->middleware('throttle:login');
    Route::get('v1/auth/forgot-password/verify', [\App\Http\Controllers\Api\PasswordResetController::class, 'verify'])->middleware('throttle:login');
    Route::post('v1/auth/forgot-password/reset', [\App\Http\Controllers\Api\PasswordResetController::class, 'reset'])->middleware('throttle:login');
    Route::post('v1/auth/forgot-password/cancel', [\App\Http\Controllers\Api\PasswordResetController::class, 'cancel'])->middleware('throttle:login');
    Route::post('v1/auth/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('v1/auth/session', [\App\Http\Controllers\Api\AuthController::class, 'session'])->middleware('auth:sanctum');

    // Convites de usuário: criação exige autenticação; aceite é público (valida token)
    Route::post('v1/invitations', [\App\Http\Controllers\Api\InvitationController::class, 'store'])->middleware('auth:sanctum');
    Route::post('v1/invitations/{token}/accept', [\App\Http\Controllers\Api\InvitationController::class, 'accept'])->middleware('throttle:login');

    // Métricas agregadas do dashboard (por tenant)
    Route::get('v1/metrics/dashboard', [\App\Http\Controllers\Api\MetricsController::class, 'dashboard'])->middleware('auth:sanctum');
    Route::get('v1/metrics/operational', [\App\Http\Controllers\Api\MetricsController::class, 'operational'])->middleware('auth:sanctum');
    Route::get('v1/metrics/reports', [\App\Http\Controllers\Api\MetricsController::class, 'reports'])->middleware('auth:sanctum');
    Route::get('v1/metrics/financial', [\App\Http\Controllers\Api\MetricsController::class, 'financial'])->middleware('auth:sanctum');
    Route::get('v1/metrics/experience', [\App\Http\Controllers\Api\MetricsController::class, 'experience'])->middleware('auth:sanctum');

    Route::get('v1/docs/ui', fn () => response()->file(public_path('swagger.html')))
        ->withoutMiddleware([
            \App\Http\Middleware\EnsureAuthenticated::class,
            'auth:sanctum',
            \App\Http\Middleware\TenantRequestContext::class,
            \App\Http\Middleware\LocaleMiddleware::class,
        ]);

    Route::get('v1/docs/error', fn () => response()->json([
        'type' => 'about:blank',
        'title' => 'Error',
        'status' => 500,
        'detail' => 'Mensagem de erro',
        'request_id' => 'uuid',
        'tenant_id' => 1,
    ]));
    Route::get('v1/docs/headers', fn () => response()->json([
        'X-Request-Id' => 'UUID opcional para correlação',
        'X-Business-Id' => 'Identificador do tenant para filtro multi-tenant',
        'Authorization' => 'Bearer <token> para rotas autenticadas',
    ]));
    Route::post('v1/integrations/evolution/messages/text', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendText']);
    Route::post('v1/integrations/evolution/messages/media', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendMedia']);
    Route::post('v1/integrations/evolution/messages/audio', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendAudio']);

    Route::post('v1/uploads', [\App\Http\Controllers\Api\UploadController::class, 'store'])->middleware(['auth:sanctum', 'throttle:uploads']);
    Route::post('v1/uploads/sign', [\App\Http\Controllers\Api\UploadController::class, 'sign'])->middleware(['auth:sanctum', 'throttle:uploads']);

    Route::prefix('v1/changelog')->middleware('auth:sanctum')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\ChangelogController::class, 'index']);
        Route::post('mark-viewed', [\App\Http\Controllers\Api\ChangelogController::class, 'markAsViewed']);
        Route::post('mark-multiple-viewed', [\App\Http\Controllers\Api\ChangelogController::class, 'markMultipleAsViewed']);
        Route::post('increment-open-count', [\App\Http\Controllers\Api\ChangelogController::class, 'incrementOpenCount']);
        Route::post('update-status', [\App\Http\Controllers\Api\ChangelogController::class, 'updateVersionStatus']);
        Route::get('{version}/data', [\App\Http\Controllers\Api\ChangelogController::class, 'getVersionData']);
    });

    // Rotas de Auditoria (Compliance LGPD)
    Route::prefix('v1/audits')->middleware('auth:sanctum')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\AuditController::class, 'index']);
        Route::get('/for-model', [\App\Http\Controllers\Api\AuditController::class, 'forModel']);
        Route::get('/stats', [\App\Http\Controllers\Api\AuditController::class, 'stats']);
        Route::get('/export/csv', [\App\Http\Controllers\Api\AuditController::class, 'exportCsv']);
        Route::get('/export/json', [\App\Http\Controllers\Api\AuditController::class, 'exportJson']);
    });

    // Rotas de Activity Log
    Route::prefix('v1/activity-logs')->middleware('auth:sanctum')->group(function () {
        Route::get('/', [\App\Http\Controllers\Api\ActivityLogController::class, 'index']);
        Route::get('/for-subject', [\App\Http\Controllers\Api\ActivityLogController::class, 'forSubject']);
    });

    Route::post('browser-logs', [\App\Http\Controllers\BrowserLogController::class, 'store']);

    // AI Translation endpoint (local/testing only)
    if (app()->environment(['local', 'testing'])) {
        Route::post('ai/translate', [\App\Http\Controllers\Api\AiTranslateController::class, 'translate']);
    }

    // Recursos públicos necessários para registro (apenas listagem e consulta)
    Route::prefix('v1')->group(function () {
        Orion::resource('market-verticals', \App\Http\Controllers\Api\MarketVerticalController::class)->only(['index', 'show']);
        Route::get('patients/sync', [\App\Http\Controllers\Api\PatientController::class, 'sync']);
        Route::get('roles/sync', [\App\Http\Controllers\Api\RoleController::class, 'sync']);
    });
});

// scaffolded resources
Route::prefix('v1')->middleware(['throttle:api', 'auth:sanctum'])->group(function () {
    Route::post('exports/entity', [\App\Http\Controllers\Api\ExportController::class, 'entity']);
    Route::post('exports/business', [\App\Http\Controllers\Api\ExportController::class, 'business']);
    // Server-Sent Events Routes
    Route::get('sse/stream', [\App\Http\Controllers\Api\SseController::class, 'stream']);
    Route::get('sse/dashboard/{businessId}', [\App\Http\Controllers\Api\SseController::class, 'dashboard']);
    Route::get('sse/appointments/{businessId}', [\App\Http\Controllers\Api\SseController::class, 'appointments']);

    Route::get('users/sync', [\App\Http\Controllers\Api\UserController::class, 'sync']);
    Route::get('services/sync', [\App\Http\Controllers\Api\ServiceController::class, 'sync']);
    Route::get('api-keys/sync', [\App\Http\Controllers\Api\ApiKeyController::class, 'sync']);
    Route::get('sales/sync', [\App\Http\Controllers\Api\SaleController::class, 'sync']);
    Route::get('transactions/sync', [\App\Http\Controllers\Api\TransactionController::class, 'sync']);
    Route::get('appointments/sync', [\App\Http\Controllers\Api\AppointmentController::class, 'sync']);
    Route::get('sale-items/sync', [\App\Http\Controllers\Api\SaleItemController::class, 'sync']);
    Route::get('system-notifications/sync', [\App\Http\Controllers\Api\SystemNotificationController::class, 'sync']);
    Route::get('patient-feedbacks/sync', [\App\Http\Controllers\Api\PatientFeedbackController::class, 'sync']);
    Route::get('appointment-integrations/sync', [\App\Http\Controllers\Api\AppointmentIntegrationController::class, 'sync']);
    Route::get('calendar-integrations/sync', [\App\Http\Controllers\Api\CalendarIntegrationController::class, 'sync']);
    Route::get('schedule-overrides/sync', [\App\Http\Controllers\Api\ScheduleOverrideController::class, 'sync']);
    Route::get('notification-settings/sync', [\App\Http\Controllers\Api\NotificationSettingController::class, 'sync']);
    Route::get('memberships/sync', [\App\Http\Controllers\Api\MembershipController::class, 'sync']);
    Route::get('anamnesis-answers/sync', [\App\Http\Controllers\Api\AnamnesisAnswerController::class, 'sync']);
    Route::get('anamnesis-question-scopes/sync', [\App\Http\Controllers\Api\AnamnesisQuestionScopeController::class, 'sync']);
    Route::get('anamnesis-questions/sync', [\App\Http\Controllers\Api\AnamnesisQuestionController::class, 'sync']);
    Route::get('user-work-schedules/sync', [\App\Http\Controllers\Api\UserWorkScheduleController::class, 'sync']);
    Route::get('business-unit-hours/sync', [\App\Http\Controllers\Api\BusinessUnitHourController::class, 'sync']);
    Route::get('docs/sync', [\App\Http\Controllers\Api\DocController::class, 'sync']);
    Orion::resource('docs', \App\Http\Controllers\Api\DocController::class);
    Route::get('anamnesis-questions/globals', [\App\Http\Controllers\Api\AnamnesisQuestionController::class, 'globals']);
    Route::get('anamnesis-questions/active', [\App\Http\Controllers\Api\AnamnesisQuestionController::class, 'active']);
    Orion::resource('anamnesis-answers', \App\Http\Controllers\Api\AnamnesisAnswerController::class);
    Orion::resource('anamnesis-question-scopes', \App\Http\Controllers\Api\AnamnesisQuestionScopeController::class);
    Orion::resource('anamnesis-questions', \App\Http\Controllers\Api\AnamnesisQuestionController::class);
    Orion::resource('api-keys', \App\Http\Controllers\Api\ApiKeyController::class);
    Orion::resource('appointment-integrations', \App\Http\Controllers\Api\AppointmentIntegrationController::class);
    Orion::resource('appointments', \App\Http\Controllers\Api\AppointmentController::class);
    Orion::resource('business-unit-hours', \App\Http\Controllers\Api\BusinessUnitHourController::class);

    Route::get('business-units/sync', [\App\Http\Controllers\Api\BusinessUnitController::class, 'sync']);
    Orion::resource('business-units', \App\Http\Controllers\Api\BusinessUnitController::class);

    Orion::resource('businesses', \App\Http\Controllers\Api\BusinessController::class);
    Orion::resource('cache', \App\Http\Controllers\Api\CacheController::class);
    Orion::resource('cache-locks', \App\Http\Controllers\Api\CacheLockController::class);

    Orion::resource('calendar-integrations', \App\Http\Controllers\Api\CalendarIntegrationController::class);
    Orion::resource('failed-jobs', \App\Http\Controllers\Api\FailedJobController::class);
    Orion::resource('job-batches', \App\Http\Controllers\Api\JobBatchController::class);
    Orion::resource('jobs', \App\Http\Controllers\Api\JobController::class);
    Orion::resource('lookups', \App\Http\Controllers\Api\LookupController::class);
    Orion::resource('market-verticals', \App\Http\Controllers\Api\MarketVerticalController::class)->except(['index', 'show']);
    Orion::resource('memberships', \App\Http\Controllers\Api\MembershipController::class);
    Orion::resource('migrations', \App\Http\Controllers\Api\MigrationController::class);
    Orion::resource('modules', \App\Http\Controllers\Api\ModuleController::class);
    Orion::resource('notification-settings', \App\Http\Controllers\Api\NotificationSettingController::class);
    Orion::resource('password-reset-tokens', \App\Http\Controllers\Api\PasswordResetTokenController::class);
    Orion::resource('patient-feedbacks', \App\Http\Controllers\Api\PatientFeedbackController::class);
    Orion::resource('permissions', \App\Http\Controllers\Api\PermissionController::class);
    Orion::resource('personal-access-tokens', \App\Http\Controllers\Api\PersonalAccessTokenController::class);
    Orion::resource('plan-modules', \App\Http\Controllers\Api\PlanModuleController::class);
    Orion::resource('plans', \App\Http\Controllers\Api\PlanController::class);
    Orion::resource('professional-services', \App\Http\Controllers\Api\ProfessionalServiceController::class);
    Orion::resource('role-permissions', \App\Http\Controllers\Api\RolePermissionController::class);
    Orion::resource('roles', \App\Http\Controllers\Api\RoleController::class);
    Orion::resource('sale-items', \App\Http\Controllers\Api\SaleItemController::class);
    Orion::resource('sales', \App\Http\Controllers\Api\SaleController::class);
    Orion::resource('schedule-overrides', \App\Http\Controllers\Api\ScheduleOverrideController::class);
    Route::get('service-categories/sync', [\App\Http\Controllers\Api\ServiceCategoryController::class, 'sync']);
    Orion::resource('service-categories', \App\Http\Controllers\Api\ServiceCategoryController::class);

    Route::get('service-package-items/sync', [\App\Http\Controllers\Api\ServicePackageItemController::class, 'sync']);
    Orion::resource('service-package-items', \App\Http\Controllers\Api\ServicePackageItemController::class);

    Route::get('service-packages/sync', [\App\Http\Controllers\Api\ServicePackageController::class, 'sync']);
    Orion::resource('service-packages', \App\Http\Controllers\Api\ServicePackageController::class);

    Orion::resource('services', \App\Http\Controllers\Api\ServiceController::class);
    Orion::resource('users', \App\Http\Controllers\Api\UserController::class);

    Route::get('roles/sync', [\App\Http\Controllers\Api\RoleController::class, 'sync']);
    Orion::resource('roles', \App\Http\Controllers\Api\RoleController::class);

    Route::get('patients/sync', [\App\Http\Controllers\Api\PatientController::class, 'sync']);
    Orion::resource('patients', \App\Http\Controllers\Api\PatientController::class);
    Orion::resource('sessions', \App\Http\Controllers\Api\SessionController::class);
    Orion::resource('system-notifications', \App\Http\Controllers\Api\SystemNotificationController::class);
    Route::put('business-units/{businessUnit:business_unit_id}', [\App\Http\Controllers\Api\BusinessUnitController::class, 'update']);
    Orion::resource('transactions', \App\Http\Controllers\Api\TransactionController::class);
    Orion::resource('user-patients', \App\Http\Controllers\Api\UserPatientController::class);
    Orion::resource('user-professionals', \App\Http\Controllers\Api\UserProfessionalController::class);

    // Rotas customizadas para horários de trabalho (antes do Orion resource)
    Route::get('users/{userId}/work-schedules', [\App\Http\Controllers\UserWorkScheduleController::class, 'index']);
    Route::post('users/{userId}/work-schedules', [\App\Http\Controllers\UserWorkScheduleController::class, 'store']);

    Orion::resource('user-work-schedules', \App\Http\Controllers\Api\UserWorkScheduleController::class);
});

Route::get('v1/docs', fn () => response()->file(public_path('openapi.json')))
    ->name('api.v1.docs.manual')
    ->withoutMiddleware([
        \App\Http\Middleware\EnsureAuthenticated::class,
        'auth:sanctum',
        \App\Http\Middleware\TenantRequestContext::class,
        \App\Http\Middleware\LocaleMiddleware::class,
    ]);

if (\Illuminate\Support\Facades\Route::hasMacro('webhooks')) {
    Route::webhooks('webhooks/evolution');
}
