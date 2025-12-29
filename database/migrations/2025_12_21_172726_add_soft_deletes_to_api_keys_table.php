<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('api_keys')) {
            return;
        }

        Schema::table('api_keys', function (Blueprint $table) {
            if (! Schema::hasColumn('api_keys', 'deleted_at')) {
                $table->softDeletes();
            }
        });

        $this->createIndex('api_keys_business_id_updated_at_index', 'api_keys', ['business_id', 'updated_at']);
        $this->createIndex('api_keys_business_id_deleted_at_index', 'api_keys', ['business_id', 'deleted_at']);
    }

    public function down(): void
    {
        if (! Schema::hasTable('api_keys')) {
            return;
        }

        Schema::table('api_keys', function (Blueprint $table) {
            if (Schema::hasColumn('api_keys', 'deleted_at')) {
                $table->dropSoftDeletes();
            }
        });

        $this->dropIndex('api_keys_business_id_updated_at_index');
        $this->dropIndex('api_keys_business_id_deleted_at_index');
    }

    private function createIndex(string $indexName, string $table, array $columns): void
    {
        $columnsList = implode(', ', $columns);

        DB::statement(sprintf(
            'CREATE INDEX CONCURRENTLY IF NOT EXISTS %s ON %s (%s)',
            $indexName,
            $table,
            $columnsList
        ));
    }

    private function dropIndex(string $indexName): void
    {
        DB::statement(sprintf(
            'DROP INDEX CONCURRENTLY IF EXISTS %s',
            $indexName
        ));
    }
};
