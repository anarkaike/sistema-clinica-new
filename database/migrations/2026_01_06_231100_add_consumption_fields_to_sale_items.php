<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sale_items', function (Blueprint $table) {
            if (! Schema::hasColumn('sale_items', 'consumed_quantity')) {
                $table->unsignedInteger('consumed_quantity')->default(0)->after('quantity');
            }

            if (! Schema::hasColumn('sale_items', 'last_consumed_at')) {
                $table->timestamp('last_consumed_at')->nullable()->after('consumed_quantity');
            }
        });
    }

    public function down(): void
    {
        Schema::table('sale_items', function (Blueprint $table) {
            if (Schema::hasColumn('sale_items', 'last_consumed_at')) {
                $table->dropColumn('last_consumed_at');
            }

            if (Schema::hasColumn('sale_items', 'consumed_quantity')) {
                $table->dropColumn('consumed_quantity');
            }
        });
    }
};
