<?php

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\DB;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;

class DatabaseSchema extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Lista o esquema do banco: engine e tabelas visíveis (schema e nome).
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $engine = config('database.default');

        $rows = DB::select(<<<'SQL'
            SELECT table_schema, table_name
            FROM information_schema.tables
            WHERE table_type = 'BASE TABLE'
              AND table_schema NOT IN ('pg_catalog','information_schema')
            ORDER BY table_schema, table_name
        SQL);

        $tables = array_map(static fn ($r) => [
            'schema' => $r->table_schema ?? null,
            'name' => $r->table_name ?? null,
        ], $rows);

        return Response::json([
            'engine' => $engine,
            'tables' => $tables,
        ]);
    }
}
