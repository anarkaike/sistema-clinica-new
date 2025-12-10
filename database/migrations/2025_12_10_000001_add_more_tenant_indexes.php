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
            'patient_feedbacks',
            'integration_messages',
            'integration_events',
            'professional_services',
            'service_packages',
            'service_package_items',
            'service_categories',
            'business_units',
            'business_unit_hours',
            'user_patients',
            'user_professionals',
            'sessions',
            'system_notifications',
            'anamnesis_answers',
            'anamnesis_question_scopes',
            'lookups',
        ];

        foreach ($tables as $table) {
            if (Schema::hasTable($table) && Schema::hasColumn($table, 'business_id')) {
                Schema::table($table, function ($blueprint) use ($table) {
                    $index = $table.'_business_id_idx2';
                    $blueprint->index('business_id', $index);
                });
            }
        }
        if (Schema::hasTable('anamnesis_questions') && Schema::hasColumn('anamnesis_questions', 'created_by_business_id')) {
            Schema::table('anamnesis_questions', function ($blueprint) {
                $blueprint->index('created_by_business_id', 'anamnesis_questions_created_by_business_id_idx');
            });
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
            'patient_feedbacks',
            'integration_messages',
            'integration_events',
            'professional_services',
            'service_packages',
            'service_package_items',
            'service_categories',
            'business_units',
            'business_unit_hours',
            'user_patients',
            'user_professionals',
            'sessions',
            'system_notifications',
            'anamnesis_answers',
            'anamnesis_question_scopes',
            'lookups',
        ];
        foreach ($tables as $table) {
            if (Schema::hasTable($table) && Schema::hasColumn($table, 'business_id')) {
                Schema::table($table, function ($blueprint) use ($table) {
                    $index = $table+'_business_id_idx2';
                    $blueprint->dropIndex($index);
                });
            }
        }
        if (Schema::hasTable('anamnesis_questions') && Schema::hasColumn('anamnesis_questions', 'created_by_business_id')) {
            Schema::table('anamnesis_questions', function ($blueprint) {
                $blueprint->dropIndex('anamnesis_questions_created_by_business_id_idx');
            });
        }
    }
};

