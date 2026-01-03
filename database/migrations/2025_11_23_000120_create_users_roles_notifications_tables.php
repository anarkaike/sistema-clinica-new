<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (! Schema::hasTable('roles')) {
            Schema::create('roles', function (Blueprint $table) {
                $table->bigIncrements('role_id');
                $table->string('role_name')->unique();
                $table->string('slug')->unique();
                $table->text('description')->nullable();
                $table->timestamps();
                $table->softDeletes();
            });
        }

        if (! Schema::hasTable('permissions')) {
            Schema::create('permissions', function (Blueprint $table) {
                $table->bigIncrements('permission_id');
                $table->string('permission_name', 100)->unique();
                $table->string('slug')->unique();
                $table->text('description')->nullable();
                $table->timestamps();
                $table->softDeletes();
            });
        }

        if (! Schema::hasTable('role_permissions')) {
            Schema::create('role_permissions', function (Blueprint $table) {
                $table->unsignedBigInteger('role_id');
                $table->unsignedBigInteger('permission_id');
                $table->timestamp('created_at')->useCurrent();
                $table->timestamp('updated_at')->nullable();
                $table->primary(['role_id', 'permission_id']);
                $table->foreign('role_id')->references('role_id')->on('roles');
                $table->foreign('permission_id')->references('permission_id')->on('permissions');
            });
        }

        if (! Schema::hasTable('memberships')) {
            Schema::create('memberships', function (Blueprint $table) {
                $table->bigIncrements('membership_id');
                $table->unsignedBigInteger('user_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id')->nullable();
                $table->unsignedBigInteger('role_id');
                $table->unsignedBigInteger('status_lookup_id')->nullable();
                $table->timestamps();
                $table->softDeletes();
                $table->unique(['user_id', 'business_id']);
                $table->foreign('user_id')->references('id')->on('users');
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('role_id')->references('role_id')->on('roles');
            });
        }

        if (! Schema::hasTable('user_patients')) {
            Schema::create('user_patients', function (Blueprint $table) {
                $table->bigIncrements('user_patient_id');
                $table->unsignedBigInteger('user_id');
                $table->string('emergency_contact_name')->nullable();
                $table->string('emergency_contact_phone', 20)->nullable();
                $table->text('notes_private')->nullable();
                $table->text('notes_public')->nullable();
                $table->string('origin')->nullable();
                $table->unsignedBigInteger('origin_lookup_id')->nullable();
                $table->string('address_street')->nullable();
                $table->string('address_number', 20)->nullable();
                $table->string('address_complement')->nullable();
                $table->string('address_neighborhood')->nullable();
                $table->string('address_city')->nullable();
                $table->string('address_state', 2)->nullable();
                $table->string('address_zip_code', 10)->nullable();
                $table->timestamps();
                $table->softDeletes();
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('user_professionals')) {
            Schema::create('user_professionals', function (Blueprint $table) {
                $table->bigIncrements('user_professional_id');
                $table->unsignedBigInteger('user_id')->unique();
                $table->text('bio')->nullable();
                $table->string('specialization')->nullable();
                $table->string('license_number', 50)->nullable();
                $table->timestamps();
                $table->softDeletes();
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('notification_settings')) {
            Schema::create('notification_settings', function (Blueprint $table) {
                $table->bigIncrements('notification_setting_id');
                $table->unsignedBigInteger('business_unit_id')->unique();
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('user_id')->nullable();
                $table->boolean('email_alerts')->default(true);
                $table->boolean('msg_alerts')->default(false);
                $table->boolean('appointment_reminders')->default(true);
                $table->boolean('marketing_emails')->default(false);
                $table->timestamps();
                $table->softDeletes();
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('user_id')->references('id')->on('users');
            });
        }

        if (! Schema::hasTable('system_notifications')) {
            Schema::create('system_notifications', function (Blueprint $table) {
                $table->bigIncrements('notification_id');
                $table->unsignedBigInteger('business_id');
                $table->unsignedBigInteger('business_unit_id')->nullable();
                $table->unsignedBigInteger('user_id');
                $table->string('title');
                $table->text('message');
                $table->string('type')->default('info');
                $table->string('status')->default('unread');
                $table->unsignedBigInteger('status_lookup_id')->nullable();
                $table->unsignedBigInteger('category_lookup_id')->nullable();
                $table->unsignedBigInteger('subcategory_lookup_id')->nullable();
                $table->timestamp('read_at')->nullable();
                $table->string('related_entity_type')->nullable();
                $table->unsignedBigInteger('related_entity_id')->nullable();
                $table->timestamps();
                $table->softDeletes();
                $table->index(['business_id']);
                $table->index(['user_id']);
                $table->foreign('business_id')->references('business_id')->on('businesses');
                $table->foreign('business_unit_id')->references('business_unit_id')->on('business_units');
                $table->foreign('user_id')->references('id')->on('users');
                // FKs para lookups serão adicionadas após criação da tabela lookups em uma migration posterior
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('system_notifications');
        Schema::dropIfExists('notification_settings');
        Schema::dropIfExists('user_professionals');
        Schema::dropIfExists('user_patients');
        Schema::dropIfExists('memberships');
        Schema::dropIfExists('role_permissions');
        Schema::dropIfExists('permissions');
        Schema::dropIfExists('roles');
    }
};
