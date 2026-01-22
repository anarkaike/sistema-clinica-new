<?php

namespace App\Providers;

use App\Domain\Integrations\Mail\MailerProviderContract;
use App\Domain\Integrations\Mail\Providers\MailersendHttpProvider;
use App\Domain\Integrations\Mail\Providers\MailersendSdkProvider;
use App\Observers\ModelObserver;
use App\Support\LoggingKeyResolver;
use Illuminate\Http\Client\Factory as HttpFactory;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\ParallelTesting;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\ServiceProvider;
use Laravel\Mcp\Request as McpRequest;
use Orion\Contracts\KeyResolver;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->registerMailerProvider();
        // Registrar Repositories
        $this->app->bind(
            \App\Repositories\Contracts\BusinessRepositoryInterface::class,
            \App\Repositories\BusinessRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\UserRepositoryInterface::class,
            \App\Repositories\UserRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\MembershipRepositoryInterface::class,
            \App\Repositories\MembershipRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\ServiceRepositoryInterface::class,
            \App\Repositories\ServiceRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\RoleRepositoryInterface::class,
            \App\Repositories\RoleRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\PasswordResetTokenRepositoryInterface::class,
            \App\Repositories\PasswordResetTokenRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\UserPatientRepositoryInterface::class,
            \App\Repositories\UserPatientRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\UserChangelogViewRepositoryInterface::class,
            \App\Repositories\UserChangelogViewRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\SaleRepositoryInterface::class,
            \App\Repositories\SaleRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\AppointmentRepositoryInterface::class,
            \App\Repositories\AppointmentRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\ServiceCategoryRepositoryInterface::class,
            \App\Repositories\ServiceCategoryRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\BusinessUnitRepositoryInterface::class,
            \App\Repositories\BusinessUnitRepository::class
        );
        $this->app->bind(
            \App\Repositories\Contracts\TransactionRepositoryInterface::class,
            \App\Repositories\TransactionRepository::class
        );

        $this->app->bind(KeyResolver::class, LoggingKeyResolver::class);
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

        RateLimiter::for('login', function ($request) {
            $isTesting = $this->app->environment('testing');
            $isPlaywright = $request->header('X-Playwright-Test') === '1';

            if ($isTesting || $isPlaywright) {
                return Limit::perMinute(1000)->by($request->ip());
            }

            return Limit::perMinute(5)->by($request->ip());
        });

        RateLimiter::for('registration', function ($request) {
            return Limit::perHour(10)->by($request->ip());
        });

        RateLimiter::for('uploads', function ($request) {
            return Limit::perMinute(20)->by($request->user()?->id ?: $request->ip());
        });
        if (config('app.env') === 'production') {
            URL::forceScheme('https');
        }

        if ($this->app->environment('testing')) {
            ParallelTesting::setUpProcess(function (string $token): void {
                Artisan::call('migrate:fresh', [
                    '--env' => 'testing',
                    '--force' => true,
                ]);
            });

            ParallelTesting::setUpTestDatabase(function (string $database, string $token, string $connection): void {
                // Desabilitar seed em testes para evitar conflitos
                // Artisan::call('db:seed', [
                //     '--database' => $connection,
                //     '--force' => true,
                // ]);
            });
        }

        if ($this->app->runningInConsole()) {
            \Illuminate\Support\Facades\Log::info('AppServiceProvider: registering console commands');
            $this->commands([
                \App\Console\Commands\TestAiLogProcessorCommand::class,
                \App\Console\Commands\InspectMcpResponseCommand::class,
                \App\Console\Commands\AiLogsCommand::class,
                \App\Console\Commands\EntityScaffold::class,
                \App\Console\Commands\EntityStatus::class,
                \App\Console\Commands\EntityCli::class,
                \App\Console\Commands\EntityFillMissing::class,
                \App\Console\Commands\EntityDescribe::class,
                \App\Console\Commands\EntityDiff::class,
                \App\Console\Commands\EntityLint::class,
                \App\Console\Commands\EntityReport::class,
                \App\Console\Commands\EntityOpen::class,
                \App\Console\Commands\EntityPlaybook::class,
                \App\Console\Commands\EntityStubTests::class,
                \App\Console\Commands\ProcessFinanceOutboxCommand::class,
                \App\Console\Commands\RequeueFinanceOutboxCommand::class,
            ]);
        }

        // Desabilitar a maioria dos observers em ambiente de teste para evitar travamentos
        // MAS manter observers críticos para funcionamento dos testes
        if ($this->app->environment('testing')) {
            // Desabilitar UserObserver em testes para evitar conflitos com controller
            // O controller já cria memberships corretamente
            return; // Pular registro dos demais observers em testes
        }

        // Otimização: Lazy-load observers - só registra os críticos no boot
        // Observers críticos (necessários para integridade de dados)
        \App\Models\Business::observe(\App\Observers\BusinessObserver::class);
        \App\Models\User::observe(\App\Observers\UserObserver::class);
        \App\Models\Membership::observe(\App\Observers\MembershipObserver::class);

        // Observers não-críticos: registrados sob demanda via defer()
        // Isso reduz overhead no boot e melhora performance de login
        $this->app->booted(function () {
            if (!app()->runningInConsole() && !app()->environment('testing')) {
                // Registra observers restantes após boot completo
                \App\Models\AnamnesisAnswer::observe(\App\Observers\AnamnesisAnswerObserver::class);
                \App\Models\AnamnesisQuestionScope::observe(\App\Observers\AnamnesisQuestionScopeObserver::class);
                \App\Models\AnamnesisQuestion::observe(\App\Observers\AnamnesisQuestionObserver::class);
                \App\Models\ApiKey::observe(\App\Observers\ApiKeyObserver::class);
                \App\Models\AppointmentIntegration::observe(\App\Observers\AppointmentIntegrationObserver::class);
                \App\Models\Appointment::observe(\App\Observers\AppointmentObserver::class);
                \App\Models\BusinessUnitHour::observe(\App\Observers\BusinessUnitHourObserver::class);
                \App\Models\BusinessUnit::observe(\App\Observers\BusinessUnitObserver::class);
                \App\Models\CalendarIntegration::observe(\App\Observers\CalendarIntegrationObserver::class);
                \App\Models\Lookup::observe(\App\Observers\LookupObserver::class);
                \App\Models\MarketVertical::observe(\App\Observers\MarketVerticalObserver::class);
                \App\Models\Module::observe(\App\Observers\ModuleObserver::class);
                \App\Models\NotificationSetting::observe(\App\Observers\NotificationSettingObserver::class);
                \App\Models\PatientFeedback::observe(\App\Observers\PatientFeedbackObserver::class);
                \App\Models\Permission::observe(\App\Observers\PermissionObserver::class);
                \App\Models\PlanModule::observe(\App\Observers\PlanModuleObserver::class);
                \App\Models\Plan::observe(\App\Observers\PlanObserver::class);
                \App\Models\ProfessionalService::observe(\App\Observers\ProfessionalServiceObserver::class);
                \App\Models\RolePermission::observe(\App\Observers\RolePermissionObserver::class);
                \App\Models\Role::observe(\App\Observers\RoleObserver::class);
                \App\Models\SaleItem::observe(\App\Observers\SaleItemObserver::class);
                \App\Models\Sale::observe(\App\Observers\SaleObserver::class);
                \App\Models\ScheduleOverride::observe(\App\Observers\ScheduleOverrideObserver::class);
                \App\Models\ServiceCategory::observe(\App\Observers\ServiceCategoryObserver::class);
                \App\Models\ServicePackageItem::observe(\App\Observers\ServicePackageItemObserver::class);
                \App\Models\ServicePackage::observe(\App\Observers\ServicePackageObserver::class);
                \App\Models\Service::observe(\App\Observers\ServiceObserver::class);
                \App\Models\SystemNotification::observe(\App\Observers\SystemNotificationObserver::class);
                \App\Models\Transaction::observe(\App\Observers\TransactionObserver::class);
                \App\Models\UserPatient::observe(\App\Observers\UserPatientObserver::class);
                \App\Models\UserProfessional::observe(\App\Observers\UserProfessionalObserver::class);
                \App\Models\UserWorkSchedule::observe(\App\Observers\UserWorkScheduleObserver::class);
                \App\Models\Doc::observe(\App\Observers\DocObserver::class);
            }
        });

        // ModelObserver genérico para modelos sem Observer específico (dispara eventos ModelChanged)
        // \App\Models\Cache::observe(ModelObserver::class);
        // \App\Models\CacheLock::observe(ModelObserver::class);
        // \App\Models\FailedJob::observe(ModelObserver::class);
        // \App\Models\JobBatch::observe(ModelObserver::class);
        // \App\Models\Job::observe(ModelObserver::class);
        // \App\Models\Migration::observe(ModelObserver::class);
        \App\Models\PasswordResetToken::observe(ModelObserver::class);
        // \App\Models\Session::observe(ModelObserver::class);
        \App\Models\PersonalAccessToken::observe(ModelObserver::class);

        if (config('app.env') !== 'production') {
            // Reduzir frequência do DB Health check para não sobrecarregar logs
            if (app()->environment('local', 'staging')) {
                try {
                    $conn = Config::get('database.connections.pgsql');
                    $driver = Config::get('database.default');
                    if ($driver === 'pgsql') {
                        $url = $conn['url'] ?? '';
                        $endpoint = Config::get('database.connections.pgsql.endpoint');
                        $hasEndpointParam = is_string($url) && str_contains($url, 'options=endpoint%3D');
                        if (! $hasEndpointParam && ! $endpoint) {
                            // Log com cache para evitar repetição excessiva
                            $cacheKey = 'db_health_warning';
                            if (!Cache::has($cacheKey)) {
                                Log::warning('[DB Health] pgsql DSN sem endpoint SNI. Defina DB_URL/DATABASE_URL com options=endpoint%3D<id> ou DB_ENDPOINT=ep-xxxx.');
                                Cache::put($cacheKey, true, 300); // 5 minutos
                            }
                        }
                    }
                } catch (\Throwable $e) {
                }
            }

            // Log de queries lentas (apenas em debug e não em testing) com threshold maior
            if (config('app.debug') && !app()->environment('testing')) {
                DB::listen(function ($query) {
                    $time = $query->time;
                    $sql = $query->sql;
                    $bindings = $query->bindings;
                    if ($time >= 100) { // Aumentado para 100ms para reduzir logs
                        Log::debug('[DB] Query', ['sql' => $sql, 'bindings' => $bindings, 'time_ms' => $time]);
                    }
                });
            }
        }

        // Sobrescrever a rota do Laravel Boost para processamento de logs com IA
        if (config('ai.enabled')) {
            \Illuminate\Support\Facades\Route::post('/_boost/browser-logs', function (\Illuminate\Http\Request $request) {
                $logs = $request->input('logs', []);
                $logger = \Illuminate\Support\Facades\Log::channel('browser');

                foreach ($logs as $log) {
                    $level = match ($log['type'] ?? 'info') {
                        'warn' => 'warning',
                        'log', 'table' => 'debug',
                        'window_error', 'uncaught_error', 'unhandled_rejection' => 'error',
                        default => $log['type'],
                    };

                    $message = $this->buildBrowserLogMessageFromData($log['data'] ?? []);

                    $logger->write(
                        level: $level,
                        message: $message,
                        context: [
                            'url' => $log['url'] ?? null,
                            'user_agent' => $log['userAgent'] ?? null,
                            'timestamp' => $log['timestamp'] ?? now()->toIso8601String(),
                        ]
                    );
                }

                return response()->json(['status' => 'logged']);
            })->name('boost.browser-logs')->withoutMiddleware(\App\Http\Middleware\VerifyCsrfToken::class);

            $streamHandler = function (\Illuminate\Http\Request $request) {
                $token = $request->header('X-Boost-Token');
                $expectedToken = config('ai.log_processor.token');
                if ($expectedToken && ! hash_equals($expectedToken, (string) $token)) {
                    return response()->json([
                        'status' => 'error',
                        'message' => 'Token inválido para acesso ao endpoint /_boost/browser-logs/stream.',
                    ], 401);
                }

                $aiLogProcessor = app(\App\Mcp\Tools\AiLogProcessor::class);
                $payload = [
                    'levels' => $request->get('levels'),
                    'message_contains' => $request->get('message_contains'),
                    'start_time' => $request->get('start_time'),
                    'end_time' => $request->get('end_time'),
                    'limit' => $request->get('limit'),
                ];

                $toolResponse = $aiLogProcessor->handle(new McpRequest($payload));
                $decoded = json_decode($toolResponse->content(), true) ?? [];

                return response()->stream(function () use ($decoded) {
                    $chunks = [
                        'analysis' => $decoded['analysis'] ?? [],
                        'sources' => $decoded['sources'] ?? [],
                        'meta' => $decoded['meta'] ?? [],
                    ];

                    foreach ($chunks as $event => $data) {
                        echo "event: {$event}\n";
                        echo 'data: '.json_encode($data, JSON_UNESCAPED_UNICODE)."\n\n";
                    }

                    echo "event: done\n";
                    echo "data: {}\n\n";

                    @ob_flush();
                    @flush();
                }, 200, [
                    'Content-Type' => 'text/event-stream',
                    'Cache-Control' => 'no-cache',
                    'X-Accel-Buffering' => 'no',
                ]);
            };

            \Illuminate\Support\Facades\Route::middleware(['api', 'throttle:30,1'])
                ->get('/_boost/browser-logs/stream', $streamHandler)
                ->name('boost.browser-logs.stream')
                ->withoutMiddleware(\App\Http\Middleware\VerifyCsrfToken::class);

            \Illuminate\Support\Facades\Route::middleware(['api', 'throttle:30,1'])
                ->get('/browser-logs/stream', $streamHandler)
                ->name('browser-logs.stream')
                ->withoutMiddleware(\App\Http\Middleware\VerifyCsrfToken::class);
        }
    }

    private function registerMailerProvider(): void
    {
        $config = config('services.mailersend');
        $driver = $config['driver'] ?? 'mailersend_http';

        $this->app->bind(MailerProviderContract::class, function ($app) use ($driver, $config) {
            return match ($driver) {
                'mailersend_http' => new MailersendHttpProvider(
                    http: $app->make(HttpFactory::class),
                    apiKey: $config['api_key'] ?? '',
                    baseUrl: $config['base_url'] ?? 'https://api.mailersend.com/v1/',
                    timeoutSeconds: $config['timeout'] ?? 10,
                ),
                default => new MailersendSdkProvider(),
            };
        });
    }

    private function buildBrowserLogMessageFromData(array $data): string
    {
        $messages = [];

        foreach ($data as $value) {
            $messages[] = match (true) {
                is_array($value) => $this->buildBrowserLogMessageFromData($value),
                is_string($value), is_numeric($value) => (string) $value,
                is_bool($value) => $value ? 'true' : 'false',
                is_null($value) => 'null',
                is_object($value) => json_encode($value),
                default => $value,
            };
        }

        return implode(' ', array_filter($messages, fn ($message) => $message !== ''));
    }
}
