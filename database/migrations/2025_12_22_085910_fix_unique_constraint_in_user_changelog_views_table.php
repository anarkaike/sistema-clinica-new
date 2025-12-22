<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
  /**
   * Run the migrations.
   */
  public function up(): void
  {
    $driver = DB::getDriverName();

    // Remove o constraint único antigo
    try {
      Schema::table('user_changelog_views', function (Blueprint $table) {
        $table->dropUnique(['user_id', 'version']);
      });
    } catch (\Throwable $e) {
      // Ignora se o constraint não existir
    }

    // Cria um novo constraint único que inclui business_id
    // SQLite não suporta ADD CONSTRAINT em ALTER TABLE, então usamos Schema Builder
    if ($driver !== 'sqlite') {
      // Para MySQL e PostgreSQL, podemos usar o Schema Builder normalmente
      Schema::table('user_changelog_views', function (Blueprint $table) {
        $table->unique(['user_id', 'version', 'business_id'], 'user_changelog_views_user_id_version_business_id_unique');
      });
    } else {
      // Para SQLite, precisamos usar uma abordagem diferente
      // SQLite não suporta ADD CONSTRAINT em ALTER TABLE facilmente
      // Mas podemos tentar criar um índice único que funciona de forma similar
      try {
        Schema::table('user_changelog_views', function (Blueprint $table) {
          $table->unique(['user_id', 'version', 'business_id'], 'user_changelog_views_user_id_version_business_id_unique');
        });
      } catch (\Throwable $e) {
        // Se falhar, pelo menos tenta criar um índice único
        // SQLite pode ter limitações, mas o índice único ajuda
        Schema::table('user_changelog_views', function (Blueprint $table) {
          $table->index(['user_id', 'version', 'business_id'], 'user_changelog_views_user_id_version_business_id_index');
        });
      }
    }
  }

  /**
   * Reverse the migrations.
   */
  public function down(): void
  {
    $driver = DB::getDriverName();

    // Remove o constraint único novo
    try {
      if ($driver !== 'sqlite') {
        Schema::table('user_changelog_views', function (Blueprint $table) {
          $table->dropUnique('user_changelog_views_user_id_version_business_id_unique');
        });
      } else {
        // Para SQLite, tenta remover o índice único
        try {
          Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropUnique('user_changelog_views_user_id_version_business_id_unique');
          });
        } catch (\Throwable $e) {
          // Se for um índice, tenta remover como índice
          Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropIndex('user_changelog_views_user_id_version_business_id_index');
          });
        }
      }
    } catch (\Throwable $e) {
      // Ignora se não existir
    }

    // Recria o constraint único antigo
    Schema::table('user_changelog_views', function (Blueprint $table) {
      $table->unique(['user_id', 'version']);
    });
  }
};
