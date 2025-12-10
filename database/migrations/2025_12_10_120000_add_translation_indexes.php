<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('service_category_translations')) {
            Schema::table('service_category_translations', function (Blueprint $table) {
                $table->index(['locale', 'name'], 'sct_locale_name_idx');
            });
        }
        if (Schema::hasTable('service_translations')) {
            Schema::table('service_translations', function (Blueprint $table) {
                $table->index(['locale', 'name'], 'st_locale_name_idx');
            });
        }
        if (Schema::hasTable('plan_translations')) {
            Schema::table('plan_translations', function (Blueprint $table) {
                $table->index(['locale', 'name'], 'pt_locale_name_idx');
            });
        }
        if (Schema::hasTable('market_vertical_translations')) {
            Schema::table('market_vertical_translations', function (Blueprint $table) {
                $table->index(['locale', 'name'], 'mvt_locale_name_idx');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('service_category_translations')) {
            Schema::table('service_category_translations', function (Blueprint $table) {
                $table->dropIndex('sct_locale_name_idx');
            });
        }
        if (Schema::hasTable('service_translations')) {
            Schema::table('service_translations', function (Blueprint $table) {
                $table->dropIndex('st_locale_name_idx');
            });
        }
        if (Schema::hasTable('plan_translations')) {
            Schema::table('plan_translations', function (Blueprint $table) {
                $table->dropIndex('pt_locale_name_idx');
            });
        }
        if (Schema::hasTable('market_vertical_translations')) {
            Schema::table('market_vertical_translations', function (Blueprint $table) {
                $table->dropIndex('mvt_locale_name_idx');
            });
        }
    }
};

