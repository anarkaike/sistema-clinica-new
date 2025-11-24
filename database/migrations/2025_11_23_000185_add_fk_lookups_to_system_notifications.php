<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;
    public function up(): void
    {
        try {
            Schema::table('system_notifications', function (Blueprint $table) {
                if (Schema::hasColumn('system_notifications', 'category_lookup_id')) {
                    $table->foreign('category_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {}

        try {
            Schema::table('system_notifications', function (Blueprint $table) {
                if (Schema::hasColumn('system_notifications', 'subcategory_lookup_id')) {
                    $table->foreign('subcategory_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {}
    }

    public function down(): void
    {
        Schema::table('system_notifications', function (Blueprint $table) {
            $table->dropForeign(['category_lookup_id']);
            $table->dropForeign(['subcategory_lookup_id']);
        });
    }
};