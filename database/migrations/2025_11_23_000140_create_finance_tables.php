<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('sales')) {
            Schema::create('sales', function (Blueprint $table) {
                $table->bigIncrements('sale_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('user_patient_id');
                $table->decimal('total_amount', 10, 2);
                $table->decimal('discount_amount', 10, 2)->default(0);
                $table->decimal('final_amount', 10, 2);
                $table->unsignedBigInteger('status_lookup_id')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_patient_id')->references('user_patient_id')->on('user_patients');
            });
        }

        if (! Schema::hasTable('sale_items')) {
            Schema::create('sale_items', function (Blueprint $table) {
                $table->bigIncrements('sale_item_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('sale_id');
                $table->unsignedBigInteger('service_id')->nullable();
                $table->integer('quantity')->default(1);
                $table->decimal('unit_price', 10, 2);
                $table->decimal('total_price', 10, 2);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('sale_id')->references('sale_id')->on('sales');
                $table->foreign('service_id')->references('service_id')->on('services');
            });
        }

        if (! Schema::hasTable('transactions')) {
            Schema::create('transactions', function (Blueprint $table) {
                $table->bigIncrements('transaction_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('sale_id');
                $table->decimal('amount', 10, 2);
                $table->string('payment_method');
                $table->unsignedBigInteger('status_lookup_id')->nullable();
                $table->timestamp('transaction_date');
                $table->string('external_payment_id')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('sale_id')->references('sale_id')->on('sales');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
        Schema::dropIfExists('sale_items');
        Schema::dropIfExists('sales');
    }
};
