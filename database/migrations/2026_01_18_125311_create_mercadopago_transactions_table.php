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
        Schema::create('mercadopago_transactions', function (Blueprint $table) {
            $table->id('transaction_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id')->onDelete('cascade');
            
            // Dados do pagamento
            $table->string('payment_id')->unique()->index();
            $table->string('status')->index(); // approved, pending, rejected, refunded, cancelled
            $table->string('status_detail')->nullable();
            $table->decimal('amount', 10, 2);
            $table->decimal('net_amount', 10, 2)->nullable(); // Valor líquido após taxas
            $table->decimal('fee_amount', 10, 2)->nullable(); // Taxa do MercadoPago
            $table->string('currency', 3)->default('BRL');
            
            // Método de pagamento
            $table->string('payment_method_id')->nullable();
            $table->string('payment_type')->nullable(); // credit_card, debit_card, ticket, etc
            $table->integer('installments')->default(1);
            
            // Dados do pagador
            $table->string('payer_email')->nullable();
            $table->string('payer_name')->nullable();
            $table->string('payer_document')->nullable();
            
            // Referência externa
            $table->string('external_reference')->nullable()->index();
            $table->text('description')->nullable();
            
            // Metadata completa do webhook
            $table->json('webhook_data')->nullable();
            
            // Controle de processamento
            $table->timestamp('processed_at')->nullable();
            $table->integer('retry_count')->default(0);
            $table->text('last_error')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
            
            // Índices compostos
            $table->index(['business_id', 'status']);
            $table->index(['business_id', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mercadopago_transactions');
    }
};
