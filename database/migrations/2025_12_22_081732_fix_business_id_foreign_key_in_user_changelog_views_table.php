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
        // Remove a foreign key constraint existente se ela existir
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropForeign(['business_id']);
        });

        // Recria a foreign key apenas para valores não-nulos
        // No PostgreSQL, foreign keys com valores NULL são permitidas por padrão,
        // mas vamos garantir que a constraint seja aplicada corretamente
        DB::statement('
            ALTER TABLE user_changelog_views
            ADD CONSTRAINT user_changelog_views_business_id_foreign
            FOREIGN KEY (business_id)
            REFERENCES businesses(business_id)
            ON DELETE CASCADE
        ');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropForeign(['business_id']);
        });

        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
        });
    }
};
