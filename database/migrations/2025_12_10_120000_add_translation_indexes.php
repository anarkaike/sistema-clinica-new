<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        $this->createIndex('service_category_translations', 'sct_locale_name_idx');
        $this->createIndex('service_translations', 'st_locale_name_idx');
        $this->createIndex('plan_translations', 'pt_locale_name_idx');
        $this->createIndex('market_vertical_translations', 'mvt_locale_name_idx');
    }

    public function down(): void
    {
        $this->dropIndex('service_category_translations', 'sct_locale_name_idx');
        $this->dropIndex('service_translations', 'st_locale_name_idx');
        $this->dropIndex('plan_translations', 'pt_locale_name_idx');
        $this->dropIndex('market_vertical_translations', 'mvt_locale_name_idx');
    }

    private function createIndex(string $table, string $index): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        DB::statement(sprintf(
            'CREATE INDEX CONCURRENTLY IF NOT EXISTS %s ON %s (locale, name)',
            $index,
            $table
        ));
    }

    private function dropIndex(string $table, string $index): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        DB::statement(sprintf(
            'DROP INDEX CONCURRENTLY IF EXISTS %s',
            $index
        ));
    }
};

