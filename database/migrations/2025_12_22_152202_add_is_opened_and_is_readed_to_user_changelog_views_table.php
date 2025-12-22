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
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->timestamp('is_opened')->nullable()->after('viewed_at');
            $table->boolean('is_readed')->default(false)->after('is_tested');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropColumn(['is_opened', 'is_readed']);
        });
    }
};
