<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('business_integrations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('business_id');
            $table->string('provider');
            $table->unsignedBigInteger('status_lookup_id')->nullable();
            $table->json('credentials')->nullable();
            $table->json('settings')->nullable();
            $table->timestamps();
            $table->unique(['business_id', 'provider']);
            $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('business_integrations');
    }
};
