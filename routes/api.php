<?php

use Illuminate\Support\Facades\Route;
use Orion\Facades\Orion;
use App\Http\Controllers\Api\UserController;

Route::middleware(['api', \App\Http\Middleware\TenantRequestContext::class])->group(function () {
    Route::get('ping', fn () => response()->json(['ok' => true]));
    Route::get('users/sync', [UserController::class, 'sync']);
    Route::get('services/sync', [\App\Http\Controllers\Api\ServiceController::class, 'sync']);
    Orion::resource('users', UserController::class);
    Route::post('v1/auth/token', [\App\Http\Controllers\Api\AuthController::class, 'token']);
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
    Route::post('v1/integrations/evolution/messages/media-file', [\App\Http\Controllers\Api\Integrations\EvolutionUploadController::class, 'media']);
    Route::post('v1/integrations/evolution/messages/ptv-file', [\App\Http\Controllers\Api\Integrations\EvolutionUploadController::class, 'ptv']);
    Route::post('v1/integrations/evolution/messages/audio', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendAudio']);
    Route::post('v1/integrations/evolution/messages/status', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendStatus']);
    Route::post('v1/integrations/evolution/messages/sticker', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendSticker']);
    Route::post('v1/integrations/evolution/messages/location', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendLocation']);
    Route::post('v1/integrations/evolution/messages/contact', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendContact']);
    Route::post('v1/integrations/evolution/messages/reaction', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendReaction']);
    Route::post('v1/integrations/evolution/messages/poll', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendPoll']);
    Route::post('v1/integrations/evolution/messages/list', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendList']);
    Route::post('v1/integrations/evolution/messages/buttons', [\App\Http\Controllers\Api\Integrations\EvolutionMessageController::class, 'sendButtons']);
    Route::post('v1/integrations/evolution/templates/create', [\App\Http\Controllers\Api\Integrations\EvolutionTemplateController::class, 'create']);
    Route::get('v1/integrations/evolution/templates/find', [\App\Http\Controllers\Api\Integrations\EvolutionTemplateController::class, 'find']);
    Route::post('v1/integrations/evolution/channel/sendTemplate', [\App\Http\Controllers\Api\Integrations\EvolutionChannelController::class, 'sendTemplate']);
    Route::post('v1/integrations/evolution/instance/create', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'create']);
    Route::get('v1/integrations/evolution/instance/fetch', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'fetch']);
    Route::get('v1/integrations/evolution/instance/connect', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'connect']);
    Route::post('v1/integrations/evolution/instance/restart', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'restart']);
    Route::post('v1/integrations/evolution/instance/setPresence', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'setPresence']);
    Route::get('v1/integrations/evolution/instance/connectionState', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'connectionState']);
    Route::delete('v1/integrations/evolution/instance/logout', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'logout']);
    Route::delete('v1/integrations/evolution/instance/delete', [\App\Http\Controllers\Api\Integrations\EvolutionInstanceController::class, 'delete']);
    Route::post('v1/integrations/evolution/settings/set', [\App\Http\Controllers\Api\Integrations\EvolutionSettingsController::class, 'set']);
    Route::get('v1/integrations/evolution/settings/find', [\App\Http\Controllers\Api\Integrations\EvolutionSettingsController::class, 'find']);
    Route::post('v1/integrations/evolution/proxy/set', [\App\Http\Controllers\Api\Integrations\EvolutionProxyController::class, 'set']);
    Route::get('v1/integrations/evolution/proxy/find', [\App\Http\Controllers\Api\Integrations\EvolutionProxyController::class, 'find']);
    Route::get('v1/integrations/evolution/groups/fetchAll', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'fetchAll']);
    Route::get('v1/integrations/evolution/groups/participants', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'participants']);
    Route::post('v1/integrations/evolution/groups/updateParticipant', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'updateParticipant']);
    Route::post('v1/integrations/evolution/groups/updateSetting', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'updateSetting']);
    Route::delete('v1/integrations/evolution/groups/leave', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'leave']);
    Route::post('v1/integrations/evolution/chat/markMessageAsRead', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'markMessageAsRead']);
    Route::post('v1/integrations/evolution/chat/updateMessage', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'updateMessage']);
    Route::post('v1/integrations/evolution/chat/fetchProfilePictureUrl', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'fetchProfilePictureUrl']);
    Route::post('v1/integrations/evolution/chat/getBase64FromMediaMessage', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'getBase64FromMediaMessage']);
    Route::post('v1/integrations/evolution/chat/sendPresence', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'sendPresence']);
    Route::post('v1/integrations/evolution/chat/findContacts', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'findContacts']);
    Route::post('v1/integrations/evolution/chat/findMessages', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'findMessages']);
    Route::post('v1/integrations/evolution/chat/findChats', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'findChats']);
    Route::post('v1/integrations/evolution/chat/archiveChat', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'archiveChat']);
    Route::post('v1/integrations/evolution/chat/markChatUnread', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'markChatUnread']);
    Route::delete('v1/integrations/evolution/chat/deleteMessageForEveryone', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'deleteMessageForEveryone']);
    Route::post('v1/integrations/evolution/chat/fetchBusinessProfile', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'fetchBusinessProfile']);
    Route::post('v1/integrations/evolution/chat/fetchProfile', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'fetchProfile']);
    Route::post('v1/integrations/evolution/chat/updateProfileName', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'updateProfileName']);
    Route::post('v1/integrations/evolution/chat/updateProfileStatus', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'updateProfileStatus']);
    Route::post('v1/integrations/evolution/chat/updateProfilePicture', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'updateProfilePicture']);
    Route::delete('v1/integrations/evolution/chat/removeProfilePicture', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'removeProfilePicture']);
    Route::get('v1/integrations/evolution/chat/fetchPrivacySettings', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'fetchPrivacySettings']);
    Route::post('v1/integrations/evolution/chat/updatePrivacySettings', [\App\Http\Controllers\Api\Integrations\EvolutionChatController::class, 'updatePrivacySettings']);
    Route::get('v1/integrations/evolution/groups/inviteCode', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'inviteCode']);
    Route::post('v1/integrations/evolution/groups/revokeInviteCode', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'revokeInviteCode']);
    Route::post('v1/integrations/evolution/groups/sendInvite', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'sendInvite']);
    Route::get('v1/integrations/evolution/groups/inviteInfo', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'inviteInfo']);
    Route::get('v1/integrations/evolution/groups/findGroupInfos', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'findGroupInfos']);
    Route::post('v1/integrations/evolution/groups/updatePicture', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'updatePicture']);
    Route::post('v1/integrations/evolution/groups/updateSubject', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'updateSubject']);
    Route::post('v1/integrations/evolution/groups/updateDescription', [\App\Http\Controllers\Api\Integrations\EvolutionGroupController::class, 'updateDescription']);
    Route::post('v1/integrations/evolution/call/offer', [\App\Http\Controllers\Api\Integrations\EvolutionCallController::class, 'offer']);
    Route::post('v1/integrations/evolution/label/handle', [\App\Http\Controllers\Api\Integrations\EvolutionLabelController::class, 'handleLabel']);
    Route::get('v1/integrations/evolution/label/find', [\App\Http\Controllers\Api\Integrations\EvolutionLabelController::class, 'findLabels']);
    Route::post('v1/integrations/evolution/storage/s3/getMedia', [\App\Http\Controllers\Api\Integrations\EvolutionStorageController::class, 'getMedia']);
    Route::post('v1/integrations/evolution/storage/s3/getMediaUrl', [\App\Http\Controllers\Api\Integrations\EvolutionStorageController::class, 'getMediaUrl']);
    Route::get('v1/integrations/evolution/info', [\App\Http\Controllers\Api\Integrations\EvolutionInfoController::class, 'info']);
    Route::get('v1/integrations/evolution/metrics', [\App\Http\Controllers\Api\Integrations\EvolutionInfoController::class, 'metrics']);
});













// scaffolded resources
Route::prefix('v1')->middleware(['auth:sanctum','throttle:api'])->group(function () {
    Orion::resource('anamnesis_answers', \App\Http\Controllers\Api\AnamnesisAnswerController::class);
    Orion::resource('anamnesis_question_scopes', \App\Http\Controllers\Api\AnamnesisQuestionScopeController::class);
    Orion::resource('anamnesis_questions', \App\Http\Controllers\Api\AnamnesisQuestionController::class);
    Orion::resource('api_keys', \App\Http\Controllers\Api\ApiKeyController::class);
    Orion::resource('appointment_integrations', \App\Http\Controllers\Api\AppointmentIntegrationController::class);
    Orion::resource('appointments', \App\Http\Controllers\Api\AppointmentController::class);
    Orion::resource('business_unit_hours', \App\Http\Controllers\Api\BusinessUnitHourController::class);
    Orion::resource('business_units', \App\Http\Controllers\Api\BusinessUnitController::class);
    Orion::resource('businesses', \App\Http\Controllers\Api\BusinessController::class);
    Orion::resource('cache', \App\Http\Controllers\Api\CacheController::class);
    Orion::resource('cache_locks', \App\Http\Controllers\Api\CacheLockController::class);
    Orion::resource('calendar_integrations', \App\Http\Controllers\Api\CalendarIntegrationController::class);
    Orion::resource('failed_jobs', \App\Http\Controllers\Api\FailedJobController::class);
    Orion::resource('job_batches', \App\Http\Controllers\Api\JobBatchController::class);
    Orion::resource('jobs', \App\Http\Controllers\Api\JobController::class);
    Orion::resource('lookups', \App\Http\Controllers\Api\LookupController::class);
    Orion::resource('market_verticals', \App\Http\Controllers\Api\MarketVerticalController::class);
    Orion::resource('memberships', \App\Http\Controllers\Api\MembershipController::class);
    Orion::resource('migrations', \App\Http\Controllers\Api\MigrationController::class);
    Orion::resource('modules', \App\Http\Controllers\Api\ModuleController::class);
    Orion::resource('notification_settings', \App\Http\Controllers\Api\NotificationSettingController::class);
    Orion::resource('password_reset_tokens', \App\Http\Controllers\Api\PasswordResetTokenController::class);
    Orion::resource('patient_feedbacks', \App\Http\Controllers\Api\PatientFeedbackController::class);
    Orion::resource('permissions', \App\Http\Controllers\Api\PermissionController::class);
    Orion::resource('personal_access_tokens', \App\Http\Controllers\Api\PersonalAccessTokenController::class);
    Orion::resource('plan_modules', \App\Http\Controllers\Api\PlanModuleController::class);
    Orion::resource('plans', \App\Http\Controllers\Api\PlanController::class);
    Orion::resource('professional_services', \App\Http\Controllers\Api\ProfessionalServiceController::class);
    Orion::resource('role_permissions', \App\Http\Controllers\Api\RolePermissionController::class);
    Orion::resource('roles', \App\Http\Controllers\Api\RoleController::class);
    Orion::resource('sale_items', \App\Http\Controllers\Api\SaleItemController::class);
    Orion::resource('sales', \App\Http\Controllers\Api\SaleController::class);
    Orion::resource('schedule_overrides', \App\Http\Controllers\Api\ScheduleOverrideController::class);
    Orion::resource('service_categories', \App\Http\Controllers\Api\ServiceCategoryController::class);
    Orion::resource('service_package_items', \App\Http\Controllers\Api\ServicePackageItemController::class);
    Orion::resource('service_packages', \App\Http\Controllers\Api\ServicePackageController::class);
    Orion::resource('services', \App\Http\Controllers\Api\ServiceController::class);
    Orion::resource('sessions', \App\Http\Controllers\Api\SessionController::class);
    Orion::resource('system_notifications', \App\Http\Controllers\Api\SystemNotificationController::class);
    Orion::resource('transactions', \App\Http\Controllers\Api\TransactionController::class);
    Orion::resource('user_patients', \App\Http\Controllers\Api\UserPatientController::class);
    Orion::resource('user_professionals', \App\Http\Controllers\Api\UserProfessionalController::class);
    Orion::resource('user_work_schedules', \App\Http\Controllers\Api\UserWorkScheduleController::class);
});

if (\Illuminate\Support\Facades\Route::hasMacro('webhooks')) {
    Route::webhooks('webhooks/evolution');
}
