<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('user_changelog_views', function (Blueprint $table) {
            // Remove o constraint único antigo
            $table->dropUnique(['user_id', 'version']);
        });

        // Cria um novo constraint único que inclui business_id
        // No PostgreSQL, valores NULL são tratados como diferentes em constraints únicos
        DB::statement('
            ALTER TABLE user_changelog_views
            ADD CONSTRAINT user_changelog_views_user_id_version_business_id_unique
            UNIQUE (user_id, version, business_id)
        ');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Remove o constraint único novo
        DB::statement('
            ALTER TABLE user_changelog_views
            DROP CONSTRAINT IF EXISTS user_changelog_views_user_id_version_business_id_unique
        ');

        // Recria o constraint único antigo
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->unique(['user_id', 'version']);
        });
    }
};
