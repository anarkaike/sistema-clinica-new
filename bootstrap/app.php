<?php

error_reporting(E_ALL & ~E_DEPRECATED & ~E_USER_DEPRECATED);

use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        then: function () {
            // Carrega automaticamente todas as rotas geradas pelo scaffold
            foreach (glob(base_path('routes/generated/*.php')) as $file) {
                require $file;
            }
        },
    )
    ->withSchedule(function (Schedule $schedule): void {
        $schedule->command('logs:prune')->hourly();
        
        // Limpar audits com mais de 2 anos (compliance LGPD)
        $schedule->command('audit:clean --days=730')->daily();
        
        // Limpar activity logs com mais de 1 ano
        $schedule->command('activitylog:clean --days=365')->daily();
    })
    ->withProviders([
        \Illuminate\Foundation\Providers\ConsoleSupportServiceProvider::class,
        \Illuminate\Foundation\Providers\FoundationServiceProvider::class,
        \App\Providers\McpServiceProvider::class,
        \App\Providers\EventServiceProvider::class,
        \App\Providers\RepositoryServiceProvider::class,
        \App\Providers\AppServiceProvider::class,
        \Illuminate\Filesystem\FilesystemServiceProvider::class,
        \Illuminate\Mail\MailServiceProvider::class,
        \Illuminate\Cache\CacheServiceProvider::class,
        \Illuminate\Database\DatabaseServiceProvider::class,
        \Illuminate\Auth\AuthServiceProvider::class,
        \Illuminate\Queue\QueueServiceProvider::class,
        \App\Providers\AuthServiceProvider::class,
    ])->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            \App\Http\Middleware\SecurityHeaders::class,
            \App\Http\Middleware\TenantRequestContext::class,
            \App\Http\Middleware\LocaleMiddleware::class,
            \App\Http\Middleware\LogActivity::class,
            \App\Http\Middleware\HandleInertiaRequests::class,
        ]);
        $middleware->api(append: [
            // \App\Http\Middleware\TestDatabaseTransaction::class, // Desabilitado para testes
            \App\Http\Middleware\TenantRequestContext::class,
            \App\Http\Middleware\LocaleMiddleware::class,
        ]);
        $middleware->alias([
            'apiAuditLogger' => \App\Http\Middleware\ApiAuditLogger::class,
            'business.active' => \App\Http\Middleware\EnsureBusinessNotBlocked::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (\Throwable $e, \Illuminate\Http\Request $request) {
            if ($request->expectsJson()) {
                if ($e instanceof \Illuminate\Validation\ValidationException) {
                    return null;
                }
                $requestId = (string) ($request->header('X-Request-Id') ?: \Illuminate\Support\Str::uuid()->toString());
                $tenantId = \App\Services\TenantContext::fromRequest($request)->businessId();
                $title = class_basename($e);
                if ($e instanceof \Illuminate\Auth\AuthenticationException) {
                    $status = 401;
                    $title = 'Unauthenticated';
                } elseif ($e instanceof \Illuminate\Auth\Access\AuthorizationException) {
                    $status = 403;
                    $title = 'Forbidden';
                } elseif ($e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface) {
                    $status = $e->getStatusCode();
                } else {
                    $status = method_exists($e, 'getStatusCode') ? $e->getStatusCode() : (method_exists($e, 'status') ? $e->status() : 500);
                }

                return response()->json([
                    'type' => 'about:blank',
                    'title' => $title,
                    'status' => $status,
                    'detail' => $e->getMessage(),
                    'request_id' => $requestId,
                    'tenant_id' => $tenantId,
                    'locale' => app()->getLocale(),
                ], $status);
            }
        });
    })->create();
