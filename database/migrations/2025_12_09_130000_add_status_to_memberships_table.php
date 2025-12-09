<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (Schema::hasTable('memberships') && !Schema::hasColumn('memberships', 'status')) {
            Schema::table('memberships', function (Blueprint $table) {
                $table->string('status')->nullable()->after('role_id');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('memberships') && Schema::hasColumn('memberships', 'status')) {
            Schema::table('memberships', function (Blueprint $table) {
                $table->dropColumn('status');
            });
        }
    }
};

