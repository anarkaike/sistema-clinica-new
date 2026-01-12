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

        // Mudança: Apenas limpar tabelas em vez de fazer wipe completo
        // Isso evita problemas com foreign keys e é mais rápido
        $this->truncateAllTables();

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

        if (config('database.default') === 'sqlite') {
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
        } else {
            // Para PostgreSQL: desabilitar triggers e truncar tabelas
            $connection->statement('SET session_replication_role = replica;');

            // Obter todas as tabelas, exceto migrations
            $tables = $connection->select("SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename NOT LIKE 'pg_%' AND tablename != 'migrations'");

            // Truncar cada tabela
            foreach ($tables as $table) {
                $connection->statement("TRUNCATE TABLE {$table->tablename} RESTART IDENTITY CASCADE");
            }

            // Reabilitar triggers
            $connection->statement('SET session_replication_role = DEFAULT;');
        }
    }

    protected function ensurePostgresConnection(): void
    {
        if (Config::get('database.default') !== 'pgsql') {
            Config::set('database.default', 'pgsql');
        }
    }
}
