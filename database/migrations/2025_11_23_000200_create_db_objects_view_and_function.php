<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public $withinTransaction = false;

    public function up(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }
        DB::statement(<<<'SQL'
CREATE OR REPLACE VIEW user_patient_business_stats AS
SELECT
  up.user_patient_id,
  up.user_id,
  m.business_id,
  u.is_active,
  COALESCE((SELECT COUNT(*) FROM appointments a WHERE a.user_patient_id = up.user_patient_id AND a.business_id = m.business_id AND a.deleted_at IS NULL), 0) AS qtd_procedures,
  COALESCE((SELECT SUM(s.final_amount) FROM sales s WHERE s.user_patient_id = up.user_patient_id AND s.business_id = m.business_id AND s.deleted_at IS NULL), 0) AS total_spent
FROM user_patients up
JOIN users u ON u.id = up.user_id
JOIN memberships m ON m.user_id = up.user_id;
SQL);

        DB::statement('DROP FUNCTION IF EXISTS get_patient_stats(INTEGER[], INTEGER);');

        DB::statement(<<<'SQL'
CREATE FUNCTION get_patient_stats(
  p_user_patient_ids INTEGER[],
  p_business_id INTEGER
)
RETURNS TABLE (
  user_patient_id BIGINT,
  qtd_procedures BIGINT,
  total_spent NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    up.user_patient_id,
    COALESCE((SELECT COUNT(*) FROM appointments a WHERE a.user_patient_id = up.user_patient_id AND a.business_id = p_business_id AND a.deleted_at IS NULL), 0)::BIGINT AS qtd_procedures,
    COALESCE((SELECT SUM(s.final_amount) FROM sales s WHERE s.user_patient_id = up.user_patient_id AND s.business_id = p_business_id AND s.deleted_at IS NULL), 0)::NUMERIC AS total_spent
  FROM user_patients up
  WHERE up.user_patient_id = ANY(p_user_patient_ids)
    AND up.deleted_at IS NULL;
END;
$$ LANGUAGE plpgsql;
SQL);
    }

    public function down(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }
        DB::statement('DROP VIEW IF EXISTS user_patient_business_stats');
        DB::statement('DROP FUNCTION IF EXISTS get_patient_stats(INTEGER[], INTEGER)');
    }
};
