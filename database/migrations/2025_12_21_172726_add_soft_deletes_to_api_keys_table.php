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
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('api_keys', function (Blueprint $table) {
            if (! Schema::hasColumn('api_keys', 'deleted_at')) {
                $table->softDeletes();
            }
            $table->index(['business_id', 'updated_at']);
            $table->index(['business_id', 'deleted_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('api_keys', function (Blueprint $table) {
            if (Schema::hasColumn('api_keys', 'deleted_at')) {
                $table->dropSoftDeletes();
            }
            $table->dropIndex(['business_id', 'updated_at']);
            $table->dropIndex(['business_id', 'deleted_at']);
        });
    }
};
