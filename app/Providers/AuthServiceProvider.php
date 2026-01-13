<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        \App\Models\AnamnesisAnswer::class => \App\Policies\AnamnesisAnswerPolicy::class,
        \App\Models\AnamnesisQuestionScope::class => \App\Policies\AnamnesisQuestionScopePolicy::class,
        \App\Models\AnamnesisQuestion::class => \App\Policies\AnamnesisQuestionPolicy::class,
        \App\Models\ApiKey::class => \App\Policies\ApiKeyPolicy::class,
        \App\Models\AppointmentIntegration::class => \App\Policies\AppointmentIntegrationPolicy::class,
        \App\Models\Appointment::class => \App\Policies\AppointmentPolicy::class,
        \App\Models\BusinessUnitHour::class => \App\Policies\BusinessUnitHourPolicy::class,
        \App\Models\BusinessUnit::class => \App\Policies\BusinessUnitPolicy::class,
        \App\Models\Business::class => \App\Policies\BusinessPolicy::class,
        \App\Models\Cache::class => \App\Policies\CachePolicy::class,
        \App\Models\CacheLock::class => \App\Policies\CacheLockPolicy::class,
        \App\Models\CalendarIntegration::class => \App\Policies\CalendarIntegrationPolicy::class,
        \App\Models\FailedJob::class => \App\Policies\FailedJobPolicy::class,
        \App\Models\JobBatch::class => \App\Policies\JobBatchPolicy::class,
        \App\Models\Job::class => \App\Policies\JobPolicy::class,
        \App\Models\Lookup::class => \App\Policies\LookupPolicy::class,
        \App\Models\MarketVertical::class => \App\Policies\MarketVerticalPolicy::class,
        \App\Models\Membership::class => \App\Policies\MembershipPolicy::class,
        \App\Models\Migration::class => \App\Policies\MigrationPolicy::class,
        \App\Models\Module::class => \App\Policies\ModulePolicy::class,
        \App\Models\NotificationSetting::class => \App\Policies\NotificationSettingPolicy::class,
        \App\Models\PasswordResetToken::class => \App\Policies\PasswordResetTokenPolicy::class,
        \App\Models\PatientFeedback::class => \App\Policies\PatientFeedbackPolicy::class,
        \App\Models\Permission::class => \App\Policies\PermissionPolicy::class,
        \App\Models\PersonalAccessToken::class => \App\Policies\PersonalAccessTokenPolicy::class,
        \App\Models\PlanModule::class => \App\Policies\PlanModulePolicy::class,
        \App\Models\Plan::class => \App\Policies\PlanPolicy::class,
        \App\Models\Product::class => \App\Policies\ProductPolicy::class,
        \App\Models\ProfessionalService::class => \App\Policies\ProfessionalServicePolicy::class,
        \App\Models\RolePermission::class => \App\Policies\RolePermissionPolicy::class,
        \App\Models\Role::class => \App\Policies\RolePolicy::class,
        \App\Models\SaleItem::class => \App\Policies\SaleItemPolicy::class,
        \App\Models\Sale::class => \App\Policies\SalePolicy::class,
        \App\Models\ScheduleOverride::class => \App\Policies\ScheduleOverridePolicy::class,
        \App\Models\ServiceCategory::class => \App\Policies\ServiceCategoryPolicy::class,
        \App\Models\ServicePackageItem::class => \App\Policies\ServicePackageItemPolicy::class,
        \App\Models\ServicePackage::class => \App\Policies\ServicePackagePolicy::class,
        \App\Models\Service::class => \App\Policies\ServicePolicy::class,
        \App\Models\Session::class => \App\Policies\SessionPolicy::class,
        \App\Models\SystemNotification::class => \App\Policies\SystemNotificationPolicy::class,
        \App\Models\Transaction::class => \App\Policies\TransactionPolicy::class,
        \App\Models\UserPatient::class => \App\Policies\UserPatientPolicy::class,
        \App\Models\UserProfessional::class => \App\Policies\UserProfessionalPolicy::class,
        \App\Models\UserWorkSchedule::class => \App\Policies\UserWorkSchedulePolicy::class,
        \App\Models\User::class => \App\Policies\UserPolicy::class,
    ];

    public function boot(): void
    {
        Gate::guessPolicyNamesUsing(function (string $modelClass) {
            return 'App\\Policies\\'.class_basename($modelClass).'Policy';
        });
    }
}
