<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('users') && ! Schema::hasColumn('users', 'preferred_locale')) {
            Schema::table('users', function (Blueprint $table) {
                $table->string('preferred_locale', 10)->nullable()->after('is_active');
                $table->index('preferred_locale');
            });
        }
        if (Schema::hasTable('businesses') && ! Schema::hasColumn('businesses', 'locale')) {
            Schema::table('businesses', function (Blueprint $table) {
                $table->string('locale', 10)->nullable()->after('slug');
                $table->index('locale');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('users') && Schema::hasColumn('users', 'preferred_locale')) {
            Schema::table('users', function (Blueprint $table) {
                $table->dropIndex(['preferred_locale']);
                $table->dropColumn('preferred_locale');
            });
        }
        if (Schema::hasTable('businesses') && Schema::hasColumn('businesses', 'locale')) {
            Schema::table('businesses', function (Blueprint $table) {
                $table->dropIndex(['locale']);
                $table->dropColumn('locale');
            });
        }
    }
};
