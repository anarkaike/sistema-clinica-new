<?php

namespace Tests\Concerns;

use Illuminate\Foundation\Testing\DatabaseTransactions;

/**
 * Trait para testes com banco PostgreSQL.
 *
 * IMPORTANTE: Este projeto usa APENAS PostgreSQL para testes.
 * SQLite NÃO é suportado.
 *
 * Usa DatabaseTransactions para melhor performance e evitar
 * travamentos causados por locks no migrate:fresh.
 *
 * REQUISITO: O banco de dados de teste deve estar com as migrações
 * aplicadas ANTES de rodar os testes. Execute:
 *   php artisan migrate --env=testing
 */
trait RefreshesPostgresDatabase
{
    use DatabaseTransactions;

    /**
     * The database connections that should have transactions.
     *
     * @var array<string>
     */
    protected $connectionsToTransact = ['pgsql'];
}
