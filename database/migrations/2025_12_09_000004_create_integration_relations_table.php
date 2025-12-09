<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('integration_relations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('integration_message_id');
            $table->string('related_type');
            $table->string('related_id');
            $table->timestamps();
            $table->index(['integration_message_id']);
            $table->foreign('integration_message_id')->references('id')->on('integration_messages')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('integration_relations');
    }
};

