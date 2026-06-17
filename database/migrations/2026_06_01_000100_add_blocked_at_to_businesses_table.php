<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('businesses', function (Blueprint $table) {
            if (! Schema::hasColumn('businesses', 'blocked_at')) {
                $table->timestamp('blocked_at')->nullable()->index();
            }
            if (! Schema::hasColumn('businesses', 'blocked_reason')) {
                $table->string('blocked_reason', 120)->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('businesses', function (Blueprint $table) {
            if (Schema::hasColumn('businesses', 'blocked_reason')) {
                $table->dropColumn('blocked_reason');
            }
            if (Schema::hasColumn('businesses', 'blocked_at')) {
                $table->dropColumn('blocked_at');
            }
        });
    }
};
