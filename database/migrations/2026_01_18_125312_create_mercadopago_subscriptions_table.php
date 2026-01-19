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
        Schema::create('mercadopago_subscriptions', function (Blueprint $table) {
            $table->id('subscription_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id')->onDelete('cascade');
            
            // Dados da assinatura
            $table->string('preapproval_id')->unique()->index();
            $table->string('status')->index(); // authorized, paused, cancelled, pending
            $table->string('reason')->nullable();
            
            // Plano
            $table->string('plan_id')->nullable();
            $table->decimal('amount', 10, 2);
            $table->string('currency', 3)->default('BRL');
            $table->string('frequency')->nullable(); // monthly, yearly
            $table->integer('frequency_type')->nullable();
            
            // Datas
            $table->timestamp('start_date')->nullable();
            $table->timestamp('end_date')->nullable();
            $table->timestamp('next_payment_date')->nullable();
            
            // Dados do assinante
            $table->string('payer_email')->nullable();
            $table->string('payer_name')->nullable();
            
            // Referência externa
            $table->string('external_reference')->nullable()->index();
            
            // Metadata
            $table->json('webhook_data')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['business_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mercadopago_subscriptions');
    }
};
