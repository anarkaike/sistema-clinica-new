<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('doc_users', function (Blueprint $table) {
            // Remove a constraint única que impede múltiplos papéis por usuário
            $table->dropUnique(['doc_id', 'user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('doc_users', function (Blueprint $table) {
            // Restaura a constraint única
            $table->unique(['doc_id', 'user_id']);
        });
    }
};
