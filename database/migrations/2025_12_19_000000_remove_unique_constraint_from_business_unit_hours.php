<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('business_unit_hours', function (Blueprint $table) {
            // Drop the unique index to allow multiple intervals per day
            $table->dropUnique(['business_unit_id', 'day_of_week']);
        });
    }

    public function down(): void
    {
        Schema::table('business_unit_hours', function (Blueprint $table) {
            $table->unique(['business_unit_id', 'day_of_week']);
        });
    }
};
