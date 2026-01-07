<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('finance_event_outbox', function (Blueprint $table) {
            if (! Schema::hasColumn('finance_event_outbox', 'last_error')) {
                $table->text('last_error')->nullable()->after('processed_at');
            }
        });
    }

    public function down(): void
    {
        Schema::table('finance_event_outbox', function (Blueprint $table) {
            if (Schema::hasColumn('finance_event_outbox', 'last_error')) {
                $table->dropColumn('last_error');
            }
        });
    }
};
