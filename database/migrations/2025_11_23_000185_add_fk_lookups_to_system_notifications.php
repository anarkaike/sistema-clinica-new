<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            return;
        }

        try {
            Schema::table('system_notifications', function (Blueprint $table) {
                if (! Schema::hasColumn('system_notifications', 'business_integration_id')) {
                    $table->unsignedBigInteger('business_integration_id')->nullable()->after('business_id');
                }
                if (Schema::hasColumn('system_notifications', 'category_lookup_id')) {
                    $table->foreign('category_lookup_id')->references('lookup_id')->on('lookups');
                }
                if (Schema::hasColumn('system_notifications', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('system_notifications', function (Blueprint $table) {
                if (Schema::hasColumn('system_notifications', 'subcategory_lookup_id')) {
                    $table->foreign('subcategory_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('memberships', function (Blueprint $table) {
                if (Schema::hasColumn('memberships', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('user_patients', function (Blueprint $table) {
                if (Schema::hasColumn('user_patients', 'origin_lookup_id')) {
                    $table->foreign('origin_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('appointments', function (Blueprint $table) {
                if (Schema::hasColumn('appointments', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('sales', function (Blueprint $table) {
                if (Schema::hasColumn('sales', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('transactions', function (Blueprint $table) {
                if (Schema::hasColumn('transactions', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('business_integrations', function (Blueprint $table) {
                if (Schema::hasColumn('business_integrations', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('integration_messages', function (Blueprint $table) {
                if (Schema::hasColumn('integration_messages', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }

        try {
            Schema::table('integration_events', function (Blueprint $table) {
                if (Schema::hasColumn('integration_events', 'status_lookup_id')) {
                    $table->foreign('status_lookup_id')->references('lookup_id')->on('lookups');
                }
            });
        } catch (\Throwable $e) {
        }
    }

    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('system_notifications', function (Blueprint $table) {
            if (Schema::hasColumn('system_notifications', 'business_integration_id')) {
                $table->dropForeign(['business_integration_id']);
                $table->dropColumn(['business_integration_id', 'integration_type']);
            }
            $table->dropForeign(['category_lookup_id']);
            $table->dropForeign(['subcategory_lookup_id']);
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('memberships', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('user_patients', function (Blueprint $table) {
            $table->dropForeign(['origin_lookup_id']);
        });

        Schema::table('appointments', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('sales', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('transactions', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('business_integrations', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('integration_messages', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });

        Schema::table('integration_events', function (Blueprint $table) {
            $table->dropForeign(['status_lookup_id']);
        });
    }
};
