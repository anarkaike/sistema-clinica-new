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
        Schema::table('patient_feedbacks', function (Blueprint $table) {
            $table->unsignedTinyInteger('nps_score')->nullable()->after('rating');
            $table->boolean('is_complaint')->default(false)->after('comment');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('patient_feedbacks', function (Blueprint $table) {
            $table->dropColumn(['nps_score', 'is_complaint']);
        });
    }
};
