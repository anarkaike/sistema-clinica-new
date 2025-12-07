<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Laravel\Mcp\Facades\Mcp;

class McpServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Mcp::local('laravel-boost', \App\Mcp\Servers\LaravelBoost::class);
    }
}
