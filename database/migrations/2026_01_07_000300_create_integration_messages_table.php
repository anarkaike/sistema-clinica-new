<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('integration_messages')) {
            return;
        }

        Schema::create('integration_messages', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('business_id');
            $table->string('provider');
            $table->string('channel');
            $table->string('direction');
            $table->string('external_id');
            $table->string('to')->nullable();
            $table->string('from')->nullable();
            $table->longText('content')->nullable();
            $table->string('status')->nullable();
            $table->string('idempotency_key')->nullable();
            $table->longText('meta')->nullable();
            $table->unsignedBigInteger('status_lookup_id')->nullable();
            $table->timestamps();

            $table->unique(['provider', 'external_id']);
            $table->index('business_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('integration_messages');
    }
};
