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
        Schema::table('user_work_schedules', function (Blueprint $table) {
            $table->unsignedBigInteger('business_unit_id')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_work_schedules', function (Blueprint $table) {
            // Reverter para não nulo pode ser perigoso se já houver dados nulos, 
            // mas aqui é o comportamento reverso esperado.
            // Para segurança em dev, vamos assumir que pode falhar se não limparmos antes.
            $table->unsignedBigInteger('business_unit_id')->nullable(false)->change();
        });
    }
};
