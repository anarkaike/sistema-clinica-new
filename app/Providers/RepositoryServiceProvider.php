<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        foreach ([
            \App\Repositories\Contracts\AnamnesisAnswerRepositoryInterface::class => \App\Repositories\AnamnesisAnswerRepository::class,
            \App\Repositories\Contracts\AnamnesisQuestionScopeRepositoryInterface::class => \App\Repositories\AnamnesisQuestionScopeRepository::class,
            \App\Repositories\Contracts\AnamnesisQuestionRepositoryInterface::class => \App\Repositories\AnamnesisQuestionRepository::class,
            \App\Repositories\Contracts\ApiKeyRepositoryInterface::class => \App\Repositories\ApiKeyRepository::class,
            \App\Repositories\Contracts\AppointmentIntegrationRepositoryInterface::class => \App\Repositories\AppointmentIntegrationRepository::class,
            \App\Repositories\Contracts\AppointmentRepositoryInterface::class => \App\Repositories\AppointmentRepository::class,
            \App\Repositories\Contracts\BusinessUnitHourRepositoryInterface::class => \App\Repositories\BusinessUnitHourRepository::class,
            \App\Repositories\Contracts\BusinessUnitRepositoryInterface::class => \App\Repositories\BusinessUnitRepository::class,
            \App\Repositories\Contracts\BusinessRepositoryInterface::class => \App\Repositories\BusinessRepository::class,
            \App\Repositories\Contracts\CacheRepositoryInterface::class => \App\Repositories\CacheRepository::class,
            \App\Repositories\Contracts\CacheLockRepositoryInterface::class => \App\Repositories\CacheLockRepository::class,
            \App\Repositories\Contracts\CalendarIntegrationRepositoryInterface::class => \App\Repositories\CalendarIntegrationRepository::class,
            \App\Repositories\Contracts\FailedJobRepositoryInterface::class => \App\Repositories\FailedJobRepository::class,
            \App\Repositories\Contracts\JobBatchRepositoryInterface::class => \App\Repositories\JobBatchRepository::class,
            \App\Repositories\Contracts\JobRepositoryInterface::class => \App\Repositories\JobRepository::class,
            \App\Repositories\Contracts\LookupRepositoryInterface::class => \App\Repositories\LookupRepository::class,
            \App\Repositories\Contracts\MarketVerticalRepositoryInterface::class => \App\Repositories\MarketVerticalRepository::class,
            \App\Repositories\Contracts\MembershipRepositoryInterface::class => \App\Repositories\MembershipRepository::class,
            \App\Repositories\Contracts\MigrationRepositoryInterface::class => \App\Repositories\MigrationRepository::class,
            \App\Repositories\Contracts\ModuleRepositoryInterface::class => \App\Repositories\ModuleRepository::class,
            \App\Repositories\Contracts\NotificationSettingRepositoryInterface::class => \App\Repositories\NotificationSettingRepository::class,
            \App\Repositories\Contracts\PasswordResetTokenRepositoryInterface::class => \App\Repositories\PasswordResetTokenRepository::class,
            \App\Repositories\Contracts\PatientFeedbackRepositoryInterface::class => \App\Repositories\PatientFeedbackRepository::class,
            \App\Repositories\Contracts\PermissionRepositoryInterface::class => \App\Repositories\PermissionRepository::class,
            \App\Repositories\Contracts\PersonalAccessTokenRepositoryInterface::class => \App\Repositories\PersonalAccessTokenRepository::class,
            \App\Repositories\Contracts\PlanModuleRepositoryInterface::class => \App\Repositories\PlanModuleRepository::class,
            \App\Repositories\Contracts\PlanRepositoryInterface::class => \App\Repositories\PlanRepository::class,
            \App\Repositories\Contracts\ProfessionalServiceRepositoryInterface::class => \App\Repositories\ProfessionalServiceRepository::class,
            \App\Repositories\Contracts\RolePermissionRepositoryInterface::class => \App\Repositories\RolePermissionRepository::class,
            \App\Repositories\Contracts\RoleRepositoryInterface::class => \App\Repositories\RoleRepository::class,
            \App\Repositories\Contracts\SaleItemRepositoryInterface::class => \App\Repositories\SaleItemRepository::class,
            \App\Repositories\Contracts\SaleRepositoryInterface::class => \App\Repositories\SaleRepository::class,
            \App\Repositories\Contracts\ScheduleOverrideRepositoryInterface::class => \App\Repositories\ScheduleOverrideRepository::class,
            \App\Repositories\Contracts\ServiceCategoryRepositoryInterface::class => \App\Repositories\ServiceCategoryRepository::class,
            \App\Repositories\Contracts\ServicePackageItemRepositoryInterface::class => \App\Repositories\ServicePackageItemRepository::class,
            \App\Repositories\Contracts\ServicePackageRepositoryInterface::class => \App\Repositories\ServicePackageRepository::class,
            \App\Repositories\Contracts\ServiceRepositoryInterface::class => \App\Repositories\ServiceRepository::class,
            \App\Repositories\Contracts\SessionRepositoryInterface::class => \App\Repositories\SessionRepository::class,
            \App\Repositories\Contracts\SystemNotificationRepositoryInterface::class => \App\Repositories\SystemNotificationRepository::class,
            \App\Repositories\Contracts\TransactionRepositoryInterface::class => \App\Repositories\TransactionRepository::class,
            \App\Domain\Finance\Contracts\SalesRepository::class => \App\Infrastructure\Finance\Persistence\EloquentSalesRepository::class,
            \App\Domain\Finance\Contracts\TransactionsRepository::class => \App\Infrastructure\Finance\Persistence\EloquentTransactionsRepository::class,
            \App\Infrastructure\Finance\Gateways\PaymentGatewayInterface::class => \App\Infrastructure\Finance\Gateways\MercadoPagoGateway::class,
            \App\Repositories\Contracts\UserPatientRepositoryInterface::class => \App\Repositories\UserPatientRepository::class,
            \App\Repositories\Contracts\UserProfessionalRepositoryInterface::class => \App\Repositories\UserProfessionalRepository::class,
            \App\Repositories\Contracts\UserWorkScheduleRepositoryInterface::class => \App\Repositories\UserWorkScheduleRepository::class,
            \App\Repositories\Contracts\UserRepositoryInterface::class => \App\Repositories\UserRepository::class,
        ] as $abstract => $concrete) {
            $this->app->bind($abstract, $concrete);
        }
    }
}
