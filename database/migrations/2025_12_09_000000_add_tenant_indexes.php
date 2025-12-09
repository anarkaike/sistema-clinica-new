<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        $tables = [
            'appointments',
            'services',
            'sales',
            'sale_items',
            'transactions',
            'notification_settings',
            'user_work_schedules',
            'api_keys',
            'calendar_integrations',
            'appointment_integrations',
            'patient_feedback',
            'integration_messages',
            'integration_events',
        ];

        foreach ($tables as $table) {
            if (Schema::hasTable($table) && Schema::hasColumn($table, 'business_id')) {
                Schema::table($table, function ($blueprint) use ($table) {
                    $blueprint->index('business_id', $table.'_business_id_index');
                });
            }
        }
    }

    public function down(): void
    {
        $tables = [
            'appointments',
            'services',
            'sales',
            'sale_items',
            'transactions',
            'notification_settings',
            'user_work_schedules',
            'api_keys',
            'calendar_integrations',
            'appointment_integrations',
            'patient_feedback',
            'integration_messages',
            'integration_events',
        ];
        foreach ($tables as $table) {
            if (Schema::hasTable($table) && Schema::hasColumn($table, 'business_id')) {
                Schema::table($table, function ($blueprint) use ($table) {
                    $blueprint->dropIndex($table.'_business_id_index');
                });
            }
        }
    }
};

