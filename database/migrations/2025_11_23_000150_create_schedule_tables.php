<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('user_work_schedules')) {
            Schema::create('user_work_schedules', function (Blueprint $table) {
                $table->bigIncrements('user_work_schedule_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('user_id');
                $table->integer('day_of_week');
                $table->string('period_type', 20)->default('morning');
                $table->time('start_time');
                $table->time('end_time');
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->unique(['business_id', 'business_unit_id', 'user_id', 'day_of_week', 'period_type']);
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('professional_services')) {
            Schema::create('professional_services', function (Blueprint $table) {
                $table->bigIncrements('id');
                $table->unsignedBigInteger('user_id');
                $table->unsignedBigInteger('service_id');
                $table->timestamp('created_at')->useCurrent();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unique(['user_id', 'service_id']);
                $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
                $table->foreign('service_id')->references('service_id')->on('services')->onDelete('cascade');
            });
        }

        if (! Schema::hasTable('schedule_overrides')) {
            Schema::create('schedule_overrides', function (Blueprint $table) {
                $table->bigIncrements('schedule_override_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('user_id');
                $table->timestamp('start_time');
                $table->timestamp('end_time');
                $table->string('reason')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('appointments')) {
            Schema::create('appointments', function (Blueprint $table) {
                $table->bigIncrements('appointment_id');
                $table->unsignedBigInteger('user_patient_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('user_id');
                $table->unsignedBigInteger('service_id');
                $table->unsignedBigInteger('sale_item_id')->nullable();
                $table->timestamp('start_time');
                $table->timestamp('end_time');
                $table->timestamp('service_start_time')->nullable();
                $table->timestamp('service_end_time')->nullable();
                $table->unsignedBigInteger('status_lookup_id')->nullable();
                $table->string('source')->nullable();
                $table->text('notes_private')->nullable();
                $table->text('notes_public')->nullable();
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('user_patient_id')->references('user_patient_id')->on('user_patients');
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_id')->references('id')->on('users');
                $table->foreign('service_id')->references('service_id')->on('services');
                $table->foreign('sale_item_id')->references('sale_item_id')->on('sale_items');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('appointments');
        Schema::dropIfExists('schedule_overrides');
        Schema::dropIfExists('professional_services');
        Schema::dropIfExists('user_work_schedules');
    }
};
