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
        // Appointments table indexes
        Schema::table('appointments', function (Blueprint $table) {
            // Composite index for business queries
            $table->index(['business_id', 'start_time', 'status_lookup_id'], 'idx_appointments_business_time_status');

            // Index for patient queries
            $table->index(['user_patient_id', 'start_time'], 'idx_appointments_patient_time');

            // Index for service queries
            $table->index(['service_id', 'business_id'], 'idx_appointments_service_business');

            // Index for time-based queries
            $table->index(['start_time', 'end_time'], 'idx_appointments_time_range');

            // Index for user queries
            $table->index(['user_id', 'business_id'], 'idx_appointments_user_business');
        });

        // User_patients table indexes
        Schema::table('user_patients', function (Blueprint $table) {
            // Index for user queries
            $table->index('user_id', 'idx_user_patients_user');

            // Index for search queries
            $table->index(['created_at', 'updated_at'], 'idx_user_patients_dates');
        });

        // Users table indexes
        Schema::table('users', function (Blueprint $table) {
            // Composite index for common queries
            $table->index(['email', 'created_at'], 'idx_users_email_created');

            // Index for name searches
            $table->index('name', 'idx_users_name');
        });

        // Memberships table indexes
        Schema::table('memberships', function (Blueprint $table) {
            // Composite index for business-user queries
            $table->index(['business_id', 'user_id', 'role_id'], 'idx_memberships_business_user_role');

            // Index for user queries
            $table->index(['user_id', 'business_id'], 'idx_memberships_user_business');
        });

        // Services table indexes
        Schema::table('services', function (Blueprint $table) {
            // Composite index for business queries
            $table->index(['business_id', 'name'], 'idx_services_business_name');

            // Index for active services
            $table->index(['business_id', 'deleted_at'], 'idx_services_business_active');
        });

        // Sales table indexes
        Schema::table('sales', function (Blueprint $table) {
            // Composite index for business queries
            $table->index(['business_id', 'created_at', 'status_lookup_id'], 'idx_sales_business_time_status');

            // Index for patient queries
            $table->index(['user_patient_id', 'business_id'], 'idx_sales_patient_business');
        });

        // Sale_items table indexes
        Schema::table('sale_items', function (Blueprint $table) {
            // Index for sale queries
            $table->index('sale_id', 'idx_sale_items_sale');

            // Index for service queries
            $table->index('service_id', 'idx_sale_items_service');
        });

        // Create partial indexes for better performance (PostgreSQL specific)
        if (config('database.default') === 'pgsql') {
            DB::statement('CREATE INDEX idx_appointments_active ON appointments (business_id, start_time) WHERE deleted_at IS NULL');
            DB::statement('CREATE INDEX idx_user_patients_active ON user_patients (user_id) WHERE deleted_at IS NULL');
            DB::statement('CREATE INDEX idx_sales_active ON sales (business_id, created_at) WHERE deleted_at IS NULL');
            DB::statement('CREATE INDEX idx_services_active ON services (business_id, name) WHERE deleted_at IS NULL');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('appointments', function (Blueprint $table) {
            $table->dropIndex('idx_appointments_business_time_status');
            $table->dropIndex('idx_appointments_patient_time');
            $table->dropIndex('idx_appointments_service_business');
            $table->dropIndex('idx_appointments_time_range');
            $table->dropIndex('idx_appointments_user_business');
        });

        Schema::table('user_patients', function (Blueprint $table) {
            $table->dropIndex('idx_user_patients_user');
            $table->dropIndex('idx_user_patients_dates');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex('idx_users_email_created');
            $table->dropIndex('idx_users_name');
        });

        Schema::table('memberships', function (Blueprint $table) {
            $table->dropIndex('idx_memberships_business_user_role');
            $table->dropIndex('idx_memberships_user_business');
        });

        Schema::table('services', function (Blueprint $table) {
            $table->dropIndex('idx_services_business_name');
            $table->dropIndex('idx_services_business_active');
        });

        Schema::table('sales', function (Blueprint $table) {
            $table->dropIndex('idx_sales_business_time_status');
            $table->dropIndex('idx_sales_patient_business');
        });

        Schema::table('sale_items', function (Blueprint $table) {
            $table->dropIndex('idx_sale_items_sale');
            $table->dropIndex('idx_sale_items_service');
        });

        // Drop partial indexes if they exist
        if (config('database.default') === 'pgsql') {
            DB::statement('DROP INDEX IF EXISTS idx_appointments_active');
            DB::statement('DROP INDEX IF EXISTS idx_user_patients_active');
            DB::statement('DROP INDEX IF EXISTS idx_sales_active');
            DB::statement('DROP INDEX IF EXISTS idx_services_active');
        }
    }
};
