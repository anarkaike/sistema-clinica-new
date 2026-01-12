<?php

namespace Tests\Concerns;

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\RefreshDatabaseState;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Config;

trait RefreshesPostgresDatabase
{
    use RefreshDatabase {
        refreshTestDatabase as baseRefreshTestDatabase;
        beginDatabaseTransaction as baseBeginDatabaseTransaction;
    }

    protected function refreshTestDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            // Para SQLite: migrar apenas na primeira vez
            if (! RefreshDatabaseState::$migrated) {
                $this->artisan('migrate:fresh', $this->migrateFreshUsing());
                $this->app[Kernel::class]->setArtisan(null);
                RefreshDatabaseState::$migrated = true;
            }

            // Para SQLite: usar transações normais como o RefreshDatabase padrão
            $this->baseBeginDatabaseTransaction();

            return;
        }

        $this->ensurePostgresConnection();

        Artisan::call('db:wipe', [
            '--database' => config('database.default', 'pgsql'),
            '--force' => true,
            '--drop-views' => true,
            '--drop-types' => true,
        ]);

        Artisan::call('migrate', [
            '--database' => config('database.default', 'pgsql'),
            '--force' => true,
        ]);

        RefreshDatabaseState::$migrated = false;

        $this->baseRefreshTestDatabase();
    }

    public function beginDatabaseTransaction(): void
    {
        // Para SQLite: usar comportamento padrão do RefreshDatabase
        if (config('database.default') === 'sqlite') {
            $this->baseBeginDatabaseTransaction();
            return;
        }

        // Para outros drivers, usar comportamento padrão
        $this->baseBeginDatabaseTransaction();
    }

    protected function truncateAllTables(): void
    {
        $database = $this->app->make('db');
        $connection = $database->connection();

        // Desabilitar foreign key checks temporariamente
        $connection->statement('PRAGMA foreign_keys = OFF');

        // Obter todas as tabelas
        $tables = $connection->select("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'");

        // Truncar cada tabela
        foreach ($tables as $table) {
            $connection->statement("DELETE FROM {$table->name}");
        }

        // Reabilitar foreign key checks
        $connection->statement('PRAGMA foreign_keys = ON');
    }

    protected function ensurePostgresConnection(): void
    {
        if (Config::get('database.default') !== 'pgsql') {
            Config::set('database.default', 'pgsql');
        }
    }
}
