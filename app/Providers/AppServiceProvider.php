<?php

namespace App\Providers;

use App\Observers\ModelObserver;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        RateLimiter::for('api', function ($request) {
            $key = optional($request->user())->id ?: $request->ip();

            return Limit::perMinute(120)->by($key);
        });
        if (env('APP_ENV') === 'production') {
            URL::forceScheme('https');
        }
        \App\Models\AnamnesisAnswer::observe(ModelObserver::class);
        \App\Models\AnamnesisQuestionScope::observe(ModelObserver::class);
        \App\Models\AnamnesisQuestion::observe(ModelObserver::class);
        \App\Models\ApiKey::observe(ModelObserver::class);
        \App\Models\AppointmentIntegration::observe(ModelObserver::class);
        \App\Models\Appointment::observe(ModelObserver::class);
        \App\Models\BusinessUnitHour::observe(ModelObserver::class);
        \App\Models\BusinessUnit::observe(ModelObserver::class);
        \App\Models\Business::observe(ModelObserver::class);
        \App\Models\Cache::observe(ModelObserver::class);
        \App\Models\CacheLock::observe(ModelObserver::class);
        \App\Models\CalendarIntegration::observe(ModelObserver::class);
        \App\Models\FailedJob::observe(ModelObserver::class);
        \App\Models\JobBatch::observe(ModelObserver::class);
        \App\Models\Job::observe(ModelObserver::class);
        \App\Models\Lookup::observe(ModelObserver::class);
        \App\Models\MarketVertical::observe(ModelObserver::class);
        // \App\Models\Membership::observe(ModelObserver::class); // Temporariamente comentado para debug
        \App\Models\Migration::observe(ModelObserver::class);
        \App\Models\Module::observe(ModelObserver::class);
        \App\Models\NotificationSetting::observe(ModelObserver::class);
        \App\Models\PasswordResetToken::observe(ModelObserver::class);
        \App\Models\PatientFeedback::observe(ModelObserver::class);
        \App\Models\Permission::observe(ModelObserver::class);
        \App\Models\PlanModule::observe(ModelObserver::class);
        \App\Models\Plan::observe(ModelObserver::class);
        \App\Models\ProfessionalService::observe(ModelObserver::class);
        \App\Models\RolePermission::observe(ModelObserver::class);
        \App\Models\Role::observe(ModelObserver::class);
        \App\Models\SaleItem::observe(ModelObserver::class);
        \App\Models\Sale::observe(ModelObserver::class);
        \App\Models\ScheduleOverride::observe(ModelObserver::class);
        \App\Models\ServiceCategory::observe(ModelObserver::class);
        \App\Models\ServicePackageItem::observe(ModelObserver::class);
        \App\Models\ServicePackage::observe(ModelObserver::class);
        \App\Models\Service::observe(ModelObserver::class);
        \App\Models\Session::observe(ModelObserver::class);
        \App\Models\SystemNotification::observe(ModelObserver::class);
        \App\Models\Transaction::observe(ModelObserver::class);
        \App\Models\UserPatient::observe(ModelObserver::class);
        \App\Models\UserProfessional::observe(ModelObserver::class);
        \App\Models\UserWorkSchedule::observe(ModelObserver::class);
        \App\Models\User::observe(ModelObserver::class);
        \App\Models\User::observe(\App\Observers\UserObserver::class);

        if (env('APP_ENV') !== 'production') {
            try {
                $conn = Config::get('database.connections.pgsql');
                $driver = Config::get('database.default');
                if ($driver === 'pgsql') {
                    $url = $conn['url'] ?? '';
                    $endpoint = env('DB_ENDPOINT');
                    $hasEndpointParam = is_string($url) && str_contains($url, 'options=endpoint%3D');
                    if (! $hasEndpointParam && ! $endpoint) {
                        Log::warning('[DB Health] pgsql DSN sem endpoint SNI. Defina DB_URL/DATABASE_URL com options=endpoint%3D<id> ou DB_ENDPOINT=ep-xxxx.');
                    }
                }
            } catch (\Throwable $e) {
            }

            try {
                DB::listen(function ($query) {
                    $sql = $query->sql;
                    $time = $query->time; // ms
                    $bindings = $query->bindings;
                    if ($time >= 50) { // só logar queries mais lentas
                        Log::debug('[DB] Query', ['sql' => $sql, 'bindings' => $bindings, 'time_ms' => $time]);
                    }
                });
            } catch (\Throwable $e) {
            }
        }
    }
}
