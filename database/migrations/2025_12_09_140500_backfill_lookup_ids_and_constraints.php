<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public $withinTransaction = false;
    public function up(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }

        // memberships.status_lookup_id from memberships.status
        if (Schema::hasColumn('memberships', 'status') && Schema::hasColumn('memberships', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE memberships m
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'status'
  AND LOWER(l.value) = LOWER(m.status)
  AND (m.status_lookup_id IS NULL);
SQL);
        }

        // system_notifications.status_lookup_id from system_notifications.status
        if (Schema::hasColumn('system_notifications', 'status') && Schema::hasColumn('system_notifications', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE system_notifications sn
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'notification_status'
  AND LOWER(l.value) = LOWER(sn.status)
  AND (sn.status_lookup_id IS NULL);
SQL);
        }

        // appointments.status_lookup_id from appointments.status
        if (Schema::hasColumn('appointments', 'status') && Schema::hasColumn('appointments', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE appointments a
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'appointment_status'
  AND LOWER(l.value) = LOWER(a.status)
  AND (a.status_lookup_id IS NULL);
SQL);
        }

        // sales.status_lookup_id from sales.status
        if (Schema::hasColumn('sales', 'status') && Schema::hasColumn('sales', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE sales s
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'sale_status'
  AND LOWER(l.value) = LOWER(s.status)
  AND (s.status_lookup_id IS NULL);
SQL);
        }

        // transactions.status_lookup_id from transactions.status
        if (Schema::hasColumn('transactions', 'status') && Schema::hasColumn('transactions', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE transactions t
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'transaction_status'
  AND LOWER(l.value) = LOWER(t.status)
  AND (t.status_lookup_id IS NULL);
SQL);
        }

        // business_integrations.status_lookup_id from business_integrations.status
        if (Schema::hasColumn('business_integrations', 'status') && Schema::hasColumn('business_integrations', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE business_integrations bi
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'status'
  AND LOWER(l.value) = LOWER(bi.status)
  AND (bi.status_lookup_id IS NULL);
SQL);
        }

        // integration_messages.status_lookup_id from integration_messages.status
        if (Schema::hasColumn('integration_messages', 'status') && Schema::hasColumn('integration_messages', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE integration_messages im
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'status'
  AND LOWER(l.value) = LOWER(im.status)
  AND (im.status_lookup_id IS NULL);
SQL);
        }

        // integration_events.status_lookup_id from integration_events.status
        if (Schema::hasColumn('integration_events', 'status') && Schema::hasColumn('integration_events', 'status_lookup_id')) {
            DB::statement(<<<SQL
UPDATE integration_events ie
SET status_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'status'
  AND LOWER(l.value) = LOWER(ie.status)
  AND (ie.status_lookup_id IS NULL);
SQL);
        }

        // user_patients.origin_lookup_id from user_patients.origin
        if (Schema::hasColumn('user_patients', 'origin') && Schema::hasColumn('user_patients', 'origin_lookup_id')) {
            DB::statement(<<<SQL
UPDATE user_patients up
SET origin_lookup_id = l.lookup_id
FROM lookups l
WHERE l.type = 'patient_origin'
  AND LOWER(l.value) = LOWER(up.origin)
  AND (up.origin_lookup_id IS NULL);
SQL);
        }

        // system_notifications.category/subcategory backfill from type and default generic
        if (Schema::hasColumn('system_notifications', 'category_lookup_id')) {
            DB::statement(<<<SQL
WITH category_map AS (
  SELECT value, lookup_id FROM lookups WHERE type = 'notification_category'
), subcategory_map AS (
  SELECT lookup_id FROM lookups WHERE type = 'notification_subcategory' AND value = 'generic'
)
UPDATE system_notifications sn
SET category_lookup_id = COALESCE(
      (SELECT lookup_id FROM category_map WHERE value = CASE
        WHEN LOWER(sn.type) = 'appointment' THEN 'appointments'
        WHEN LOWER(sn.type) = 'financial' THEN 'financial'
        ELSE 'system'
      END),
      (SELECT lookup_id FROM category_map WHERE value = 'system')
    ),
    subcategory_lookup_id = COALESCE(sn.subcategory_lookup_id,
      (SELECT lookup_id FROM subcategory_map LIMIT 1)
    )
WHERE sn.category_lookup_id IS NULL;
SQL);
        }

        // Enforce NOT NULL when safe
        DB::statement(<<<SQL
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM memberships WHERE status_lookup_id IS NULL) THEN
    ALTER TABLE memberships ALTER COLUMN status_lookup_id SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM system_notifications WHERE status_lookup_id IS NULL) THEN
    ALTER TABLE system_notifications ALTER COLUMN status_lookup_id SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM appointments WHERE status_lookup_id IS NULL) THEN
    ALTER TABLE appointments ALTER COLUMN status_lookup_id SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM sales WHERE status_lookup_id IS NULL) THEN
    ALTER TABLE sales ALTER COLUMN status_lookup_id SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM transactions WHERE status_lookup_id IS NULL) THEN
    ALTER TABLE transactions ALTER COLUMN status_lookup_id SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM system_notifications WHERE category_lookup_id IS NULL) THEN
    ALTER TABLE system_notifications ALTER COLUMN category_lookup_id SET NOT NULL;
  END IF;
END $$;
SQL);
    }

    public function down(): void
    {
        // No-op: Only backfill and constraints; reversing is not necessary
    }
};

