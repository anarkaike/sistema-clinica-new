<?php

namespace Tests\Concerns;

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\RefreshDatabaseState;

/**
 * Trait para refresh de banco PostgreSQL em testes.
 *
 * IMPORTANTE: Este projeto usa APENAS PostgreSQL para testes.
 * SQLite NÃO é suportado.
 */
trait RefreshesPostgresDatabase
{
    use RefreshDatabase {
        refreshTestDatabase as baseRefreshTestDatabase;
    }

    protected function refreshTestDatabase(): void
    {
        if (! RefreshDatabaseState::$migrated) {
            $this->artisan('migrate:fresh', $this->migrateFreshUsing());
            $this->app[Kernel::class]->setArtisan(null);
            RefreshDatabaseState::$migrated = true;
        }

        $this->beginDatabaseTransaction();
    }

    protected function beginDatabaseTransaction(): void
    {
        $database = $this->app->make('db');
        $connection = $database->connection();

        $connection->beginTransaction();

        $this->beforeApplicationDestroyed(function () use ($database) {
            $connection = $database->connection();
            $connection->rollBack();
        });
    }
}
