<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('calendar_integrations')) {
            Schema::create('calendar_integrations', function (Blueprint $table) {
                $table->bigIncrements('calendar_integration_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('user_id')->nullable();
                $table->string('integration_type');
                $table->string('provider');
                $table->text('access_token');
                $table->text('refresh_token');
                $table->timestamp('token_expiry');
                $table->string('calendar_id');
                $table->string('last_sync_status')->nullable();
                $table->text('last_sync_error')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('appointment_integrations')) {
            Schema::create('appointment_integrations', function (Blueprint $table) {
                $table->bigIncrements('appointment_integration_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id');
                $table->unsignedBigInteger('appointment_id');
                $table->unsignedBigInteger('calendar_integration_id');
                $table->string('external_event_id');
                $table->timestamps();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->unsignedBigInteger('updated_by')->nullable();
                $table->softDeletes();
                $table->unsignedBigInteger('deleted_by')->nullable();
                $table->unique(['appointment_id', 'calendar_integration_id']);
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('appointment_id')->references('appointment_id')->on('appointments');
                $table->foreign('calendar_integration_id')->references('calendar_integration_id')->on('calendar_integrations');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('appointment_integrations');
        Schema::dropIfExists('calendar_integrations');
    }
};
