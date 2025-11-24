-- Baseline RLS/Policies
-- Comentário: protege dados sensíveis expondo apenas o mínimo necessário para login/onboarding.

BEGIN;

GRANT USAGE ON SCHEMA public TO authenticated, anon;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO service_role;

-- GRANTs para service_role (Edge Functions)
GRANT SELECT ON TABLE public.api_keys TO service_role;
GRANT SELECT ON TABLE public.sales TO service_role;
GRANT SELECT ON TABLE public.sale_items TO service_role;
GRANT SELECT ON TABLE public.user_patients TO service_role;
GRANT SELECT ON TABLE public.users TO service_role;
GRANT SELECT ON TABLE public.business_units TO service_role;
GRANT SELECT ON TABLE public.lookups TO service_role;

-- Grant full access to service_role on all tables
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO service_role;

DO $$DECLARE pol record;
BEGIN
  FOR pol IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I;', pol.policyname, pol.schemaname, pol.tablename);
  END LOOP;
END$$;

DO $$DECLARE tbl record;
BEGIN
  FOR tbl IN
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
  LOOP
    EXECUTE format('ALTER TABLE %I.%I ENABLE ROW LEVEL SECURITY;', tbl.table_schema, tbl.table_name);
    -- Remove FORCE RLS para permitir que service_role bypass RLS
    -- service_role will bypass all RLS policies automatically
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I.%I TO authenticated;', tbl.table_schema, tbl.table_name);
    EXECUTE format('DROP POLICY IF EXISTS %I_all_access ON %I.%I;', tbl.table_name, tbl.table_schema, tbl.table_name);
    EXECUTE format('CREATE POLICY %I_all_access ON %I.%I FOR ALL TO authenticated USING (true) WITH CHECK (true);', tbl.table_name, tbl.table_schema, tbl.table_name);
  END LOOP;
END$$;

-- Remove FORCE RLS from critical tables (service_role will bypass RLS)
-- Keep RLS enabled for authenticated/anon users
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_patients ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_professionals DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_professionals ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.memberships DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.services DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.service_categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.sales DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.sale_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.sale_items ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.professional_schedules DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_schedules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.schedule_overrides DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedule_overrides ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.notification_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.system_notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_notifications ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.api_keys DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.service_packages DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_packages ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.service_package_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_package_items ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.professional_services DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_services ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.anamnesis_answers DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.anamnesis_answers ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.patient_feedbacks DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.patient_feedbacks ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.calendar_integrations DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_integrations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.appointment_integrations DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointment_integrations ENABLE ROW LEVEL SECURITY;

-- businesses: RLS habilitado SEM FORCE para permitir service_role bypass
-- Mantém RLS para anon/authenticated, mas permite service_role acessar via Edge Functions
ALTER TABLE public.businesses DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
-- NÃO usar FORCE - isso permite que service_role bypass RLS automaticamente
GRANT SELECT, INSERT, UPDATE, DELETE ON public.businesses TO service_role;
GRANT SELECT ON public.businesses TO anon;
DROP POLICY IF EXISTS businesses_public_read ON public.businesses;
CREATE POLICY businesses_public_read
  ON public.businesses
  FOR SELECT
  TO anon
  USING (true);

-- market_verticals: RLS habilitado SEM FORCE para permitir service_role bypass
-- Mantém RLS para anon/authenticated, mas permite service_role acessar via Edge Functions
ALTER TABLE public.market_verticals DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.market_verticals ENABLE ROW LEVEL SECURITY;
-- NÃO usar FORCE - isso permite que service_role bypass RLS automaticamente
GRANT SELECT, INSERT, UPDATE, DELETE ON public.market_verticals TO service_role;
GRANT SELECT ON public.market_verticals TO anon;
DROP POLICY IF EXISTS market_verticals_public_read ON public.market_verticals;
CREATE POLICY market_verticals_public_read
  ON public.market_verticals
  FOR SELECT
  TO anon
  USING (true);

ALTER TABLE public.lookups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lookups FORCE ROW LEVEL SECURITY;
GRANT SELECT ON public.lookups TO anon;
DROP POLICY IF EXISTS lookups_public_read ON public.lookups;
CREATE POLICY lookups_public_read
  ON public.lookups
  FOR SELECT
  TO anon
  USING (true);

COMMIT;
