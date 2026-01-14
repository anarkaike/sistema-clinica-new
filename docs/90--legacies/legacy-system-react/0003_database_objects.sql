-- Database Objects: Views and Functions
-- Cria view e função para estatísticas de pacientes

BEGIN;

-- View: user_patient_business_stats
-- Calcula totais por paciente e negócio
CREATE OR REPLACE VIEW user_patient_business_stats AS
SELECT
    up.user_patient_id,
    up.user_id,
    m.business_id,
    u.is_active,
    -- quantidade de procedimentos (consultas) por paciente no negócio
    -- IMPORTANTE: appointments.user_patient_id é UUID que referencia users.user_id (não user_patients.user_patient_id)
    COALESCE(
        (
            SELECT COUNT(*)
            FROM appointments a
            WHERE
                a.user_patient_id = up.user_id
                AND a.business_id = m.business_id
                AND a.deleted_at IS NULL
        ),
        0
    ) AS qtd_procedures,
    -- total gasto (soma do final_amount) por paciente no negócio
    -- IMPORTANTE: sales.user_patient_id é UUID que referencia users.user_id (não user_patients.user_patient_id)
    COALESCE(
        (
            SELECT SUM(s.final_amount)
            FROM sales s
            WHERE
                s.user_patient_id = up.user_id
                AND s.business_id = m.business_id
                AND s.deleted_at IS NULL
        ),
        0
    ) AS total_spent
FROM
    user_patients up
    JOIN users u ON u.user_id = up.user_id
    JOIN memberships m ON m.user_id = up.user_id
    AND (
        m.status IS NULL
        OR m.status = 'active'
    );

-- Função SQL para calcular qtd_procedures e total_spent em tempo real
-- Usa subqueries para calcular os valores diretamente no banco
-- IMPORTANTE: appointments.user_patient_id é UUID que referencia users.user_id (não user_patients.user_patient_id)
CREATE OR REPLACE FUNCTION get_patient_stats(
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
    COALESCE(
      (SELECT COUNT(*)
       FROM appointments a
       WHERE a.user_patient_id = up.user_id  -- appointments.user_patient_id referencia users.user_id (UUID)
         AND a.business_id = p_business_id
         AND a.deleted_at IS NULL
      ), 0
    )::BIGINT AS qtd_procedures,
    COALESCE(
      (SELECT SUM(s.final_amount)
       FROM sales s
       WHERE s.user_patient_id = up.user_id  -- sales.user_patient_id também referencia users.user_id (UUID)
         AND s.business_id = p_business_id
         AND s.deleted_at IS NULL
      ), 0
    )::NUMERIC AS total_spent
  FROM user_patients up
  WHERE up.user_patient_id = ANY(p_user_patient_ids)
    AND up.deleted_at IS NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Permissões
GRANT
EXECUTE ON FUNCTION get_patient_stats (INTEGER[], INTEGER) TO authenticated,
service_role;

COMMIT;
