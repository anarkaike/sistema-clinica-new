<?php

namespace App\Providers;

use App\Domain\Finance\Contracts\SalesRepository as SalesRepoContract;
use App\Domain\Finance\Contracts\TransactionsRepository as TransactionsRepoContract;
use App\Infrastructure\Finance\Repositories\EloquentSalesRepository;
use App\Infrastructure\Finance\Repositories\EloquentTransactionsRepository;
use Illuminate\Support\ServiceProvider;

class FinanceServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Bind domain contracts to Eloquent implementations
        $this->app->bind(SalesRepoContract::class, EloquentSalesRepository::class);
        $this->app->bind(TransactionsRepoContract::class, EloquentTransactionsRepository::class);
    }

    public function boot(): void
    {
        // Future: publish config or run migrations for Finance module
    }
}
