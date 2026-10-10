<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('authorization_failures', static function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('ability', 50);
            $table->string('model_class');
            $table->unsignedBigInteger('model_id')->nullable();
            $table->string('reason', 255);
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->json('context')->nullable();
            $table->timestamp('occurred_at')->useCurrent();
            $table->timestamps();

            $table->index(['user_id', 'occurred_at']);
            $table->index(['model_class', 'model_id']);
            $table->index('ability');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('authorization_failures');
    }
};
