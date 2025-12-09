<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('integration_messages', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('business_id');
            $table->string('provider');
            $table->string('channel');
            $table->string('direction');
            $table->string('external_id');
            $table->string('to')->nullable();
            $table->string('from')->nullable();
            $table->json('content')->nullable();
            $table->unsignedBigInteger('status_lookup_id')->nullable();
            $table->string('idempotency_key')->nullable();
            $table->timestamp('sent_at')->nullable();
            $table->timestamp('received_at')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();
            $table->unique(['provider', 'external_id']);
            $table->index(['business_id']);
            $table->foreign('business_id')->references('business_id')->on('businesses')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('integration_messages');
    }
};
