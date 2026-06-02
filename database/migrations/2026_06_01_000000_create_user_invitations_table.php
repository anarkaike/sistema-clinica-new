<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_invitations', function (Blueprint $table) {
            $table->bigIncrements('invitation_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id')->cascadeOnDelete()->index();
            $table->unsignedBigInteger('business_unit_id')->nullable();
            $table->unsignedBigInteger('role_id')->nullable();
            $table->string('email', 180)->index();
            $table->string('token', 64)->unique(); // sha256 hex do token enviado
            $table->string('status', 20)->default('pending')->index(); // pending|accepted|expired|revoked
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('accepted_at')->nullable();
            $table->unsignedBigInteger('invited_by')->nullable();
            $table->timestamps();

            $table->index(['business_id', 'email']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_invitations');
    }
};
