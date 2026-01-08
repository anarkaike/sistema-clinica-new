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

            // Limpar dados após cada teste (sem usar transações que apagam schema)
            $this->beforeApplicationDestroyed(function () {
                $this->truncateAllTables();
            });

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
        $database = $this->app->make('db');
        $connection = $database->connection();

        // Para SQLite: verificar se já existe transação ativa
        if (config('database.default') === 'sqlite') {
            try {
                // Tentar iniciar transação APENAS se não houver uma ativa
                if ($connection->getPdo() && !$connection->getPdo()->inTransaction()) {
                    $dispatcher = $connection->getEventDispatcher();
                    $connection->unsetEventDispatcher();
                    $connection->beginTransaction();
                    $connection->setEventDispatcher($dispatcher);

                    // Registrar rollback no tearDown
                    $this->beforeApplicationDestroyed(function () use ($connection) {
                        if ($connection->getPdo() && $connection->getPdo()->inTransaction()) {
                            $dispatcher = $connection->getEventDispatcher();
                            $connection->unsetEventDispatcher();
                            $connection->rollBack();
                            $connection->setEventDispatcher($dispatcher);
                        }
                    });
                }
            } catch (\Exception $e) {
                // Se falhar (nested transaction), silenciosamente ignorar
                // O teste rodará sem isolamento de transação, mas funcionará
            }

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
