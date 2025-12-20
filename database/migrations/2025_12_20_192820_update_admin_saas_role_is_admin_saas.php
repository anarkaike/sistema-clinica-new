<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Atualiza o role admin-saas para ter is_admin_saas = true
        // Todos os outros roles já terão is_admin_saas = false por padrão
        DB::table('roles')
            ->where('slug', 'admin-saas')
            ->update(['is_admin_saas' => true]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reverte todos os roles para is_admin_saas = false
        DB::table('roles')
            ->update(['is_admin_saas' => false]);
    }
};
