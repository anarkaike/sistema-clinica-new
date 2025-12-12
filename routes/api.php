<?php

use Illuminate\Support\Facades\Route;
use Orion\Facades\Orion;
use App\Http\Controllers\Api\UserController;

Route::middleware(['api', \App\Http\Middleware\TenantRequestContext::class])->group(function () {
    Route::get('ping', fn () => response()->json(['ok' => true]));

    // Alias públicos de sync (sem autenticação) para testes e bootstrap
    Route::get('users/sync', [\App\Http\Controllers\Api\UserController::class, 'sync']);
    Route::get('services/sync', [\App\Http\Controllers\Api\ServiceController::class, 'sync']);

    Route::post('v1/auth/token', [\App\Http\Controllers\Api\AuthController::class, 'token']);
    Route::post('v1/auth/register-business', [\App\Http\Controllers\Auth\BusinessRegistrationController::class, 'store'])
        ->middleware([\App\Http\Middleware\ApiAuditLogger::class]);
    Route::post('v1/auth/forgot-password', function (\Illuminate\Http\Request $request) {
        $request->validate(['email' => 'required|email']);
        return response()->json(['success' => true, 'message' => __('api.success')]);
    });
    Route::post('v1/auth/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('v1/docs', fn () => response()->file(public_path('openapi.json')));
    Route::get('v1/docs/ui', fn () => response()->file(public_path('swagger.html')));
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

    // Recursos públicos necessários para registro (apenas listagem e consulta)
    Route::prefix('v1')->group(function () {
        Orion::resource('market-verticals', \App\Http\Controllers\Api\MarketVerticalController::class)->only(['index','show']);
        Route::get('patients/sync',                     [\App\Http\Controllers\Api\PatientController::class, 'sync']);
        Route::get('roles/sync',                        [\App\Http\Controllers\Api\RoleController::class, 'sync']);
    });
});













// scaffolded resources
Route::prefix('v1')->middleware(['auth:sanctum','throttle:api'])->group(function () {
    Route::get('users/sync',                        [\App\Http\Controllers\Api\UserController::class, 'sync']);
    Route::get('services/sync',                     [\App\Http\Controllers\Api\ServiceController::class, 'sync']);
    Orion::resource('anamnesis_answers',            \App\Http\Controllers\Api\AnamnesisAnswerController::class);
    Orion::resource('anamnesis_question_scopes',    \App\Http\Controllers\Api\AnamnesisQuestionScopeController::class);
    Orion::resource('anamnesis_questions',          \App\Http\Controllers\Api\AnamnesisQuestionController::class);
    Orion::resource('api_keys',                     \App\Http\Controllers\Api\ApiKeyController::class);
    Orion::resource('appointment_integrations',     \App\Http\Controllers\Api\AppointmentIntegrationController::class);
    Orion::resource('appointments',                 \App\Http\Controllers\Api\AppointmentController::class);
    Orion::resource('business_unit_hours',          \App\Http\Controllers\Api\BusinessUnitHourController::class);
    Orion::resource('business_units',               \App\Http\Controllers\Api\BusinessUnitController::class);
    Orion::resource('businesses',                   \App\Http\Controllers\Api\BusinessController::class);
    Orion::resource('cache',                        \App\Http\Controllers\Api\CacheController::class);
    Orion::resource('cache_locks',                  \App\Http\Controllers\Api\CacheLockController::class);
    Orion::resource('calendar_integrations',        \App\Http\Controllers\Api\CalendarIntegrationController::class);
    Orion::resource('failed_jobs',                  \App\Http\Controllers\Api\FailedJobController::class);
    Orion::resource('job_batches',                  \App\Http\Controllers\Api\JobBatchController::class);
    Orion::resource('jobs',                         \App\Http\Controllers\Api\JobController::class);
    Orion::resource('lookups',                      \App\Http\Controllers\Api\LookupController::class);
    Orion::resource('market-verticals',             \App\Http\Controllers\Api\MarketVerticalController::class)->except(['index','show']);
    Orion::resource('memberships',                  \App\Http\Controllers\Api\MembershipController::class);
    Orion::resource('migrations',                   \App\Http\Controllers\Api\MigrationController::class);
    Orion::resource('modules',                      \App\Http\Controllers\Api\ModuleController::class);
    Orion::resource('notification_settings',        \App\Http\Controllers\Api\NotificationSettingController::class);
    Orion::resource('password_reset_tokens',        \App\Http\Controllers\Api\PasswordResetTokenController::class);
    Orion::resource('patient_feedbacks',            \App\Http\Controllers\Api\PatientFeedbackController::class); 
    Orion::resource('permissions',                  \App\Http\Controllers\Api\PermissionController::class);
    Orion::resource('personal_access_tokens',       \App\Http\Controllers\Api\PersonalAccessTokenController::class);
    Orion::resource('plan_modules',                 \App\Http\Controllers\Api\PlanModuleController::class);
    Orion::resource('plans',                        \App\Http\Controllers\Api\PlanController::class);
    Orion::resource('professional_services',        \App\Http\Controllers\Api\ProfessionalServiceController::class);
    Orion::resource('role_permissions',             \App\Http\Controllers\Api\RolePermissionController::class);
    Orion::resource('roles',                        \App\Http\Controllers\Api\RoleController::class);
    Orion::resource('sale_items',                   \App\Http\Controllers\Api\SaleItemController::class);
    Orion::resource('sales',                        \App\Http\Controllers\Api\SaleController::class);
    Orion::resource('schedule_overrides',           \App\Http\Controllers\Api\ScheduleOverrideController::class);
    Orion::resource('service_categories',           \App\Http\Controllers\Api\ServiceCategoryController::class);
    Route::get('service_categories/sync',           [\App\Http\Controllers\Api\ServiceCategoryController::class, 'sync']);
    Orion::resource('service_package_items',        \App\Http\Controllers\Api\ServicePackageItemController::class);
    Orion::resource('service_packages',             \App\Http\Controllers\Api\ServicePackageController::class);
    Orion::resource('services',                     \App\Http\Controllers\Api\ServiceController::class);
    Orion::resource('users',                        \App\Http\Controllers\Api\UserController::class);
    Orion::resource('roles',                        \App\Http\Controllers\Api\RoleController::class);
    Route::get('roles/sync',                        [\App\Http\Controllers\Api\RoleController::class, 'sync']);
    Orion::resource('patients',                     \App\Http\Controllers\Api\PatientController::class);
    Route::get('patients/sync',                     [\App\Http\Controllers\Api\PatientController::class, 'sync']);
    Orion::resource('sessions',                     \App\Http\Controllers\Api\SessionController::class);
    Orion::resource('system_notifications',         \App\Http\Controllers\Api\SystemNotificationController::class);
    Orion::resource('transactions',                 \App\Http\Controllers\Api\TransactionController::class);
    Orion::resource('user_patients',                \App\Http\Controllers\Api\UserPatientController::class);
    Orion::resource('user_professionals',           \App\Http\Controllers\Api\UserProfessionalController::class);
    Orion::resource('user_work_schedules',          \App\Http\Controllers\Api\UserWorkScheduleController::class);
});

if (\Illuminate\Support\Facades\Route::hasMacro('webhooks')) {
    Route::webhooks('webhooks/evolution');
}
