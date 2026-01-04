<?php

namespace Tests\Concerns;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\RefreshDatabaseState;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Config;

trait RefreshesPostgresDatabase
{
    use RefreshDatabase {
        refreshTestDatabase as baseRefreshTestDatabase;
    }

    protected function refreshTestDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->baseRefreshTestDatabase();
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

    protected function ensurePostgresConnection(): void
    {
        if (Config::get('database.default') !== 'pgsql') {
            Config::set('database.default', 'pgsql');
        }
    }
}
