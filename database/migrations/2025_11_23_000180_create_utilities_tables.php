<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('lookups')) {
            Schema::create('lookups', function (Blueprint $table) {
                $table->bigIncrements('lookup_id');
                $table->string('type', 100);
                $table->string('value', 100);
                $table->string('label');
                $table->integer('display_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->json('metadata')->nullable();
                $table->string('color_hex', 9)->nullable();
                $table->timestamps();
                $table->unique(['type', 'value']);
                $table->index(['type']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('lookups');
    }
};
