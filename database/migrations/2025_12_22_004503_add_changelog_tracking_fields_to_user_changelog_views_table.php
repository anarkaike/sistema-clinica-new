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
            $table->boolean('is_viewed')->default(false)->after('viewed_at');
            $table->boolean('is_tested')->default(false)->after('is_viewed');
            $table->integer('open_count')->default(0)->after('is_tested');
            $table->json('feedback')->nullable()->after('open_count');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_changelog_views', function (Blueprint $table) {
            $table->dropColumn(['is_viewed', 'is_tested', 'open_count', 'feedback']);
        });
    }
};
