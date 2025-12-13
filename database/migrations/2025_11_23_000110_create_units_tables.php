<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('business_units')) {
            Schema::create('business_units', function (Blueprint $table) {
                $table->bigIncrements('business_unit_id');
                $table->unsignedBigInteger('business_id');
                $table->string('name');
                $table->string('email')->unique();
                $table->string('phone', 20)->nullable();
                $table->text('address')->nullable();
                $table->string('timezone', 50)->default('America/Sao_Paulo');
                $table->time('opening_time')->nullable();
                $table->time('closing_time')->nullable();
                $table->string('currency', 10)->default('BRL');
                $table->decimal('tax_rate', 5, 2)->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
            });
        }

        if (! Schema::hasTable('business_unit_hours')) {
            Schema::create('business_unit_hours', function (Blueprint $table) {
                $table->bigIncrements('business_unit_hour_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->integer('day_of_week');
                $table->time('opening_time')->nullable();
                $table->time('closing_time')->nullable();
                $table->boolean('is_closed')->default(false);
                $table->timestamp('created_at')->useCurrent();
                $table->timestamp('updated_at')->nullable();
                $table->unique(['business_unit_id', 'day_of_week']);
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('business_unit_hours');
        Schema::dropIfExists('business_units');
    }
};
