<?php

namespace App\Providers;

use App\Domain\Finance\Contracts\SalesRepository as SalesRepoContract;
use App\Domain\Finance\Contracts\TransactionsRepository as TransactionsRepoContract;
use App\Infrastructure\Finance\Repositories\EloquentSalesRepository;
use App\Infrastructure\Finance\Repositories\EloquentTransactionsRepository;
use Illuminate\Support\ServiceProvider;

/**
 * @deprecated Os bindings registrados aqui são sobrescritos por
 * {@see \App\Providers\RepositoryServiceProvider} (carregado em bootstrap/app.php),
 * que aponta os contratos Finance para as implementações canônicas em
 * App\Infrastructure\Finance\Persistence. As implementações referenciadas abaixo
 * (App\Infrastructure\Finance\Repositories) são código morto e quebrado.
 * Marcado para remoção — ver docs/40--tech-manual/80--backlog/finance-repository-duplication.md
 */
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
