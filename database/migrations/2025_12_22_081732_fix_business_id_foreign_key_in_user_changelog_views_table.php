<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $driver = DB::getDriverName();

        // Remove a foreign key constraint existente se ela existir
        try {
            Schema::table('user_changelog_views', function (Blueprint $table) {
                $table->dropForeign(['business_id']);
            });
        } catch (\Throwable $e) {
            // Ignora se a foreign key não existir ou se o driver não suportar
        }

        // Recria a foreign key usando Schema Builder (compatível com SQLite, MySQL e PostgreSQL)
        // SQLite tem limitações: não suporta ADD CONSTRAINT em ALTER TABLE
        // O Schema Builder do Laravel já lida com essas diferenças automaticamente
        if ($driver !== 'sqlite') {
            // Para MySQL e PostgreSQL, podemos recriar a foreign key normalmente
            Schema::table('user_changelog_views', function (Blueprint $table) {
                $table->foreign('business_id')
                    ->references('business_id')
                    ->on('businesses')
                    ->onDelete('cascade');
            });
        }
        // Para SQLite, a foreign key já foi criada na migration original
        // e não podemos recriá-la facilmente sem recriar a tabela inteira
        // SQLite permite foreign keys, mas não suporta ADD CONSTRAINT em ALTER TABLE
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $driver = DB::getDriverName();

        try {
            Schema::table('user_changelog_views', function (Blueprint $table) {
                $table->dropForeign(['business_id']);
            });
        } catch (\Throwable $e) {
            // Ignora se a foreign key não existir ou se o driver não suportar
        }

        // Restaura a foreign key original apenas para MySQL e PostgreSQL
        if ($driver !== 'sqlite') {
            Schema::table('user_changelog_views', function (Blueprint $table) {
                $table->foreign('business_id')
                    ->references('business_id')
                    ->on('businesses')
                    ->onDelete('cascade');
            });
        }
    }
};
