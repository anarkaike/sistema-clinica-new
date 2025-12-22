<?php

namespace App\Providers;

use App\Services\Ai\AiService;
use App\Services\Ai\AiServiceManager;
use App\Services\Ai\Contracts\AiServiceInterface;
use Illuminate\Support\ServiceProvider;

class AiServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        // Registra o Manager como singleton
        $this->app->singleton(AiServiceManager::class, function ($app) {
            return new AiServiceManager;
        });

        // Registra o AiService como singleton
        $this->app->singleton(AiService::class, function ($app) {
            return new AiService($app->make(AiServiceManager::class));
        });

        // Registra a interface para injeção de dependência
        $this->app->bind(AiServiceInterface::class, AiService::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
