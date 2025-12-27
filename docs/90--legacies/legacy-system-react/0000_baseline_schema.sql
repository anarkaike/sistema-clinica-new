-- Baseline Schema (consolidated) - Canonical per MCP Postgres + src/db/schema.ts
-- Creates all tables with final columns, PKs, FKs, uniques and indexes. No seeds or RLS here.

BEGIN;

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- market_verticals
CREATE TABLE IF NOT EXISTS public.market_verticals (
  market_vertical_id serial PRIMARY KEY,
  name varchar(100) NOT NULL UNIQUE,
  key varchar(50) NOT NULL UNIQUE,
  is_active boolean DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- plans
CREATE TABLE IF NOT EXISTS public.plans (
  plan_id serial PRIMARY KEY,
  name varchar(100) NOT NULL UNIQUE,
  description text,
  price numeric(10,2),
  billing_cycle varchar(255),
  is_active boolean DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid
);

-- modules
CREATE TABLE IF NOT EXISTS public.modules (
  module_id serial PRIMARY KEY,
  module_name varchar(100) NOT NULL UNIQUE,
  module_key varchar(50) NOT NULL UNIQUE,
  description text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- plan_modules (tabela pivô entre plans e modules)
CREATE TABLE IF NOT EXISTS public.plan_modules (
  plan_id integer NOT NULL,
  module_id integer NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  CONSTRAINT plan_modules_plan_id_module_id_pk PRIMARY KEY (plan_id, module_id)
);

-- businesses
CREATE TABLE IF NOT EXISTS public.businesses (
  business_id serial PRIMARY KEY,
  market_vertical_id integer NOT NULL,
  name varchar(255) NOT NULL UNIQUE,
  plan_id integer,
  domain varchar(255),
  slug varchar(100),
  colors json,
  images json,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);
CREATE UNIQUE INDEX IF NOT EXISTS businesses_domain_unique ON public.businesses (domain) WHERE domain IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS businesses_slug_unique ON public.businesses (slug) WHERE slug IS NOT NULL;

-- api_keys suportam tokens de integrações (component → service → store → Supabase/IndexedDB)
-- Essas chaves podem ser usadas para autenticar requisições de API
-- entre componentes, procedimentos e a loja (store)
CREATE TABLE IF NOT EXISTS public.api_keys (
  api_key_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id integer NOT NULL REFERENCES public.businesses(business_id) ON DELETE CASCADE,
  name varchar(120) NOT NULL,
  secret_hash text NOT NULL,
  last_four char(4) NOT NULL,
  scopes text[] NOT NULL DEFAULT ARRAY['appointments:read']::text[],
  last_used_at timestamp,
  expires_at timestamp,
  revoked_at timestamp,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid
);

CREATE INDEX IF NOT EXISTS api_keys_business_id_idx ON public.api_keys (business_id);
CREATE INDEX IF NOT EXISTS api_keys_last_used_at_idx ON public.api_keys (last_used_at);

-- business_units
CREATE TABLE IF NOT EXISTS public.business_units (
  business_unit_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  name varchar(255) NOT NULL,
  email varchar(255) NOT NULL UNIQUE,
  phone varchar(20),
  address text,
  timezone varchar(50) DEFAULT 'America/Sao_Paulo',
  opening_time time,
  closing_time time,
  currency varchar(10) DEFAULT 'BRL',
  tax_rate numeric(5,2),
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- business_unit_hours
CREATE TABLE IF NOT EXISTS public.business_unit_hours (
  business_unit_hour_id serial PRIMARY KEY,
  business_unit_id integer NOT NULL,
  day_of_week integer NOT NULL,
  opening_time time,
  closing_time time,
  is_closed boolean NOT NULL DEFAULT false,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp
);
CREATE UNIQUE INDEX IF NOT EXISTS business_unit_hours_business_unit_id_day_of_week_unique ON public.business_unit_hours (business_unit_id, day_of_week);
CREATE INDEX IF NOT EXISTS idx_business_unit_hours_business_unit_id ON public.business_unit_hours (business_unit_id);

-- roles
CREATE TABLE IF NOT EXISTS public.roles (
  role_id serial PRIMARY KEY,
  role_name varchar(255) NOT NULL UNIQUE,
  slug varchar(255) NOT NULL UNIQUE,
  description text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- permissions
CREATE TABLE IF NOT EXISTS public.permissions (
  permission_id serial PRIMARY KEY,
  permission_name varchar(100) NOT NULL UNIQUE,
  slug varchar(255) NOT NULL UNIQUE,
  description text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- role_permissions
CREATE TABLE IF NOT EXISTS public.role_permissions (
  role_id integer NOT NULL,
  permission_id integer NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid,
  CONSTRAINT role_permissions_role_id_permission_id_pk PRIMARY KEY (role_id, permission_id)
);

-- users
CREATE TABLE IF NOT EXISTS public.users (
  user_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id uuid UNIQUE,
  full_name varchar(255) NOT NULL,
  cpf varchar(14) UNIQUE,
  email varchar(255) NOT NULL UNIQUE,
  phone varchar(20),
  birth_date date,
  avatar_url varchar(255),
  last_login_at timestamp,
  is_active boolean DEFAULT true,
  email_verified_at timestamp,
  force_clear_cache boolean DEFAULT false,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- notification_settings
CREATE TABLE IF NOT EXISTS public.notification_settings (
  notification_setting_id serial PRIMARY KEY,
  business_unit_id integer UNIQUE,
  business_id integer NOT NULL,
  user_id uuid,
  email_alerts boolean DEFAULT true,
  msg_alerts boolean DEFAULT false,
  appointment_reminders boolean DEFAULT true,
  marketing_emails boolean DEFAULT false,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

CREATE TABLE IF NOT EXISTS public.system_notifications (
  notification_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer,
  user_id uuid NOT NULL,
  title varchar(255) NOT NULL,
  message text NOT NULL,
  type varchar(50) NOT NULL DEFAULT 'info',
  status varchar(50) NOT NULL DEFAULT 'unread',
  category_lookup_id integer,
  subcategory_lookup_id integer,
  read_at timestamp,
  related_entity_type varchar(50),
  related_entity_id integer,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);
CREATE INDEX IF NOT EXISTS idx_system_notifications_business ON public.system_notifications (business_id);
CREATE INDEX IF NOT EXISTS idx_system_notifications_user ON public.system_notifications (user_id);
CREATE INDEX IF NOT EXISTS idx_system_notifications_status ON public.system_notifications (status);
CREATE INDEX IF NOT EXISTS idx_system_notifications_category ON public.system_notifications (category_lookup_id);

-- memberships
CREATE TABLE IF NOT EXISTS public.memberships (
  membership_id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL,
  business_id integer NOT NULL,
  business_unit_id integer,
  role_id integer NOT NULL,
  status varchar(255) DEFAULT 'active' NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

ALTER TABLE public.memberships
  ADD CONSTRAINT memberships_user_business_unique UNIQUE (user_id, business_id);

CREATE INDEX IF NOT EXISTS idx_memberships_user_id ON public.memberships (user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_business_id ON public.memberships (business_id);

-- user_patients
CREATE TABLE IF NOT EXISTS public.user_patients (
  user_patient_id serial PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE,
  emergency_contact_name varchar(255),
  emergency_contact_phone varchar(20),
  notes_private text,
  notes_public text,
  origin varchar(255),
  address_street varchar(255),
  address_number varchar(20),
  address_complement varchar(255),
  address_neighborhood varchar(255),
  address_city varchar(255),
  address_state varchar(2),
  address_zip_code varchar(10),
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- user_professionals
CREATE TABLE IF NOT EXISTS public.user_professionals (
  user_professional_id serial PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE,
  bio text,
  specialization varchar(255),
  license_number varchar(50),
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- service_categories
CREATE TABLE IF NOT EXISTS public.service_categories (
  service_categorie_id serial PRIMARY KEY,
  market_vertical_id integer,
  business_id integer REFERENCES public.businesses(business_id) ON DELETE CASCADE,
  business_unit_id integer,
  name varchar(255) NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- services
CREATE TABLE IF NOT EXISTS public.services (
  service_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer,
  service_categorie_id integer,
  name varchar(255) NOT NULL,
  description text,
  duration_minutes integer NOT NULL,
  price numeric(10,2) NOT NULL,
  price_promotional numeric(10,2),
  min_sessions integer NOT NULL DEFAULT 1,
  max_sessions integer NOT NULL DEFAULT 1,
  session_frequency_notes varchar(255),
  pre_service_recommendations text,
  post_service_recommendations text,
  is_active boolean DEFAULT true,
  is_package_only boolean DEFAULT false,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- service_packages
CREATE TABLE IF NOT EXISTS public.service_packages (
  service_package_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  name varchar(255) NOT NULL,
  description text,
  total_price numeric(10,2) NOT NULL,
  discount_amount numeric(10,2) DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- service_package_items
CREATE TABLE IF NOT EXISTS public.service_package_items (
  service_package_item_id serial PRIMARY KEY,
  service_package_id integer NOT NULL,
  service_id integer NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric(10,2) NOT NULL DEFAULT 0,
  discount_amount numeric(10,2) DEFAULT 0,
  total_price numeric(10,2) NOT NULL DEFAULT 0,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- sales
CREATE TABLE IF NOT EXISTS public.sales (
  sale_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  user_patient_id uuid NOT NULL,
  total_amount numeric(10,2) NOT NULL,
  discount_amount numeric(10,2) DEFAULT '0',
  final_amount numeric(10,2) NOT NULL,
  status varchar(255),
  notes text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- sale_items
CREATE TABLE IF NOT EXISTS public.sale_items (
  sale_item_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  sale_id integer NOT NULL,
  service_id integer,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric(10,2) NOT NULL,
  total_price numeric(10,2) NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- transactions
CREATE TABLE IF NOT EXISTS public.transactions (
  transaction_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  sale_id integer NOT NULL,
  amount numeric(10,2) NOT NULL,
  payment_method varchar(255) NOT NULL,
  status varchar(255) NOT NULL DEFAULT 'Pending',
  transaction_date timestamp NOT NULL,
  external_payment_id varchar(255),
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- anamnesis_questions
CREATE TABLE IF NOT EXISTS public.anamnesis_questions (
  anamnesis_question_id serial PRIMARY KEY,
  market_vertical_id integer,
  created_by_business_id integer,
  created_by_business_unit_id integer,
  question_text text NOT NULL,
  question_type varchar(50) NOT NULL,
  options json,
  display_order integer NOT NULL DEFAULT 0,
  is_required boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- anamnesis_question_scopes
CREATE TABLE IF NOT EXISTS public.anamnesis_question_scopes (
  scope_id serial PRIMARY KEY,
  question_id integer NOT NULL,
  business_id integer NOT NULL,
  business_unit_id integer,
  question_text_custom text,
  options_custom json,
  is_required_custom boolean,
  display_order integer NOT NULL DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  question_type_custom text
);

-- anamnesis_answers
CREATE TABLE IF NOT EXISTS public.anamnesis_answers (
  anamnesis_answer_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  user_patient_id uuid NOT NULL,
  anamnesis_question_id integer NOT NULL,
  answer_value text NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid,
  CONSTRAINT anamnesis_answers_user_patient_id_anamnesis_question_id_unique UNIQUE (user_patient_id, anamnesis_question_id)
);

-- patient_feedbacks
CREATE TABLE IF NOT EXISTS public.patient_feedbacks (
  patient_feedback_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  appointment_id integer,
  user_patient_id uuid NOT NULL,
  rating integer,
  comment text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- calendar_integrations
CREATE TABLE IF NOT EXISTS public.calendar_integrations (
  calendar_integration_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  user_id uuid,
  integration_type varchar(255) NOT NULL,
  provider varchar(255) NOT NULL,
  access_token text NOT NULL,
  refresh_token text NOT NULL,
  token_expiry timestamp NOT NULL,
  calendar_id varchar(255) NOT NULL,
  last_sync_status varchar(50),
  last_sync_error text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- appointment_integrations
CREATE TABLE IF NOT EXISTS public.appointment_integrations (
  appointment_integration_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  appointment_id integer NOT NULL,
  calendar_integration_id integer NOT NULL,
  external_event_id varchar(255) NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid,
  CONSTRAINT appointment_integrations_appointment_id_calendar_integration_id_unique UNIQUE (appointment_id, calendar_integration_id)
);

-- professional_schedules
-- user_professional_id é INTEGER que referencia user_professionals.user_professional_id
-- user_id é UUID que referencia users.user_id diretamente
CREATE TABLE IF NOT EXISTS public.professional_schedules (
  professional_schedule_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  user_professional_id integer,
  user_id uuid,
  day_of_week integer NOT NULL,
  period_type varchar(20) NOT NULL DEFAULT 'morning',
  start_time time NOT NULL,
  end_time time NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- professional_services
-- NOTA: user_professional_id é UUID que referencia users.user_id (não user_professionals.user_professional_id)
-- Isso mantém consistência com appointments.user_professional_id e schedule_overrides.user_professional_id
CREATE TABLE IF NOT EXISTS public.professional_services (
  user_professional_id uuid NOT NULL,
  service_id integer NOT NULL,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  CONSTRAINT professional_services_user_professional_id_service_id_pk PRIMARY KEY (user_professional_id, service_id)
);

-- schedule_overrides
-- NOTA: user_professional_id é UUID que referencia users.user_id (não user_professionals.user_professional_id)
-- Isso mantém consistência com appointments.user_professional_id e professional_services.user_professional_id
CREATE TABLE IF NOT EXISTS public.schedule_overrides (
  schedule_override_id serial PRIMARY KEY,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  user_professional_id uuid NOT NULL,
  start_time timestamp NOT NULL,
  end_time timestamp NOT NULL,
  reason varchar(255),
  notes text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid
);

-- appointments
CREATE TABLE IF NOT EXISTS public.appointments (
  appointment_id serial PRIMARY KEY,
  user_patient_id uuid NOT NULL,
  business_id integer NOT NULL,
  business_unit_id integer NOT NULL,
  user_professional_id uuid NOT NULL,
  service_id integer NOT NULL,
  sale_item_id integer,
  start_time timestamp NOT NULL,
  end_time timestamp NOT NULL,
  service_start_time timestamp,
  service_end_time timestamp,
  status varchar(255) NOT NULL DEFAULT 'Pending',
  source varchar(255),
  notes_private text,
  notes_public text,
  created_at timestamp DEFAULT now() NOT NULL,
  created_by uuid,
  updated_at timestamp,
  updated_by uuid,
  deleted_at timestamp,
  deleted_by uuid
);

-- lookups
CREATE TABLE IF NOT EXISTS public.lookups (
  lookup_id serial PRIMARY KEY,
  type varchar(100) NOT NULL,
  value varchar(100) NOT NULL,
  label varchar(255) NOT NULL,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  metadata json,
  color_hex varchar(9),
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp
);
CREATE UNIQUE INDEX IF NOT EXISTS lookups_type_value_unique ON public.lookups (type, value);
CREATE INDEX IF NOT EXISTS idx_lookups_type ON public.lookups (type);

CREATE INDEX IF NOT EXISTS idx_scopes_active ON public.anamnesis_question_scopes (is_active);
CREATE INDEX IF NOT EXISTS idx_scopes_business ON public.anamnesis_question_scopes (business_id);
CREATE INDEX IF NOT EXISTS idx_scopes_unit ON public.anamnesis_question_scopes (business_unit_id);
CREATE INDEX IF NOT EXISTS idx_scopes_question ON public.anamnesis_question_scopes (question_id);
CREATE INDEX IF NOT EXISTS idx_scopes_order ON public.anamnesis_question_scopes (business_id, business_unit_id, display_order);
CREATE UNIQUE INDEX IF NOT EXISTS unique_question_scope ON public.anamnesis_question_scopes (question_id, business_id, COALESCE(business_unit_id, 0));

CREATE INDEX IF NOT EXISTS idx_professional_schedules_user_id ON public.professional_schedules (user_id);

-- Função RPC: perguntas efetivas de anamnese considerando precedência de escopos
CREATE OR REPLACE FUNCTION public.get_effective_anamnesis_questions(
  p_business_id integer,
  p_business_unit_id integer DEFAULT NULL
)
RETURNS TABLE (
  anamnesis_question_id integer,
  question_text text,
  question_type varchar,
  options json,
  is_required boolean,
  market_vertical_id integer,
  scope_id integer,
  scope_business_id integer,
  scope_unit_id integer,
  display_order integer,
  is_active boolean,
  precedence integer,
  created_by_business_id integer,
  has_text_override boolean,
  has_options_override boolean,
  has_required_override boolean,
  is_global_question boolean,
  has_scope boolean
)
LANGUAGE plpgsql STABLE
AS $$
BEGIN
  RETURN QUERY
    WITH ranked_scopes AS (
      SELECT
        q.anamnesis_question_id,
        q.question_text AS base_text,
        q.question_type,
        q.options AS base_options,
        q.is_required AS base_required,
        q.market_vertical_id,
        q.created_by_business_id,
        s.scope_id,
        s.business_id AS scope_business_id,
        s.business_unit_id AS scope_unit_id,
        s.question_text_custom,
        s.options_custom,
        s.is_required_custom,
        s.display_order,
        s.is_active,
        CASE
          WHEN s.business_unit_id IS NOT NULL THEN 3
          WHEN s.business_id IS NOT NULL AND s.business_unit_id IS NULL THEN 2
          ELSE 1
        END AS precedence,
        ROW_NUMBER() OVER (
          PARTITION BY q.anamnesis_question_id
          ORDER BY
            CASE
              WHEN s.business_unit_id IS NOT NULL THEN 3
              WHEN s.business_id IS NOT NULL AND s.business_unit_id IS NULL THEN 2
              ELSE 1
            END DESC
        ) AS rn
      FROM public.anamnesis_questions q
      LEFT JOIN public.anamnesis_question_scopes s ON s.question_id = q.anamnesis_question_id
      WHERE
        (
          q.created_by_business_id IS NULL
          OR q.created_by_business_id = p_business_id
        )
        AND (
          s.scope_id IS NULL
          OR (
            s.business_id = p_business_id
            AND (
              s.business_unit_id IS NULL
              OR s.business_unit_id = p_business_unit_id
            )
          )
        )
    )
    SELECT
      rs.anamnesis_question_id,
      COALESCE(rs.question_text_custom, rs.base_text) AS question_text,
      rs.question_type,
      COALESCE(rs.options_custom, rs.base_options) AS options,
      COALESCE(rs.is_required_custom, rs.base_required) AS is_required,
      rs.market_vertical_id,
      rs.scope_id,
      rs.scope_business_id,
      rs.scope_unit_id,
      rs.display_order,
      rs.is_active,
      rs.precedence,
      rs.created_by_business_id,
      (rs.question_text_custom IS NOT NULL) AS has_text_override,
      (rs.options_custom IS NOT NULL) AS has_options_override,
      (rs.is_required_custom IS NOT NULL) AS has_required_override,
      (rs.created_by_business_id IS NULL) AS is_global_question,
      (rs.scope_id IS NOT NULL) AS has_scope
    FROM ranked_scopes rs
    WHERE rs.rn = 1
      AND (rs.is_active = true OR rs.scope_id IS NULL)
    ORDER BY COALESCE(rs.display_order, 999999), rs.anamnesis_question_id;
END;
$$;

-- FKs
ALTER TABLE public.plan_modules
  ADD CONSTRAINT plan_modules_plan_id_plans_fk FOREIGN KEY (plan_id) REFERENCES public.plans (plan_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT plan_modules_module_id_modules_fk FOREIGN KEY (module_id) REFERENCES public.modules (module_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.businesses
  ADD CONSTRAINT businesses_market_vertical_id_fk FOREIGN KEY (market_vertical_id) REFERENCES public.market_verticals (market_vertical_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT businesses_plan_id_fk FOREIGN KEY (plan_id) REFERENCES public.plans (plan_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.business_units
  ADD CONSTRAINT business_units_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.notification_settings
  ADD CONSTRAINT notification_settings_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT notification_settings_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT notification_settings_user_id_fk FOREIGN KEY (user_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.system_notifications
  ADD CONSTRAINT system_notifications_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT system_notifications_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT system_notifications_category_lookup_fk FOREIGN KEY (category_lookup_id) REFERENCES public.lookups (lookup_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT system_notifications_subcategory_lookup_fk FOREIGN KEY (subcategory_lookup_id) REFERENCES public.lookups (lookup_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

-- Seeds: notification categories e subcategorias padrão
WITH upsert_category AS (
  INSERT INTO public.lookups (type, value, label, display_order, is_active, metadata, created_at, updated_at)
  VALUES
    ('notification_category', 'appointments', 'Agenda', 1, true, '{"description":"Eventos de agenda"}'::json, NOW(), NOW()),
    ('notification_category', 'financial', 'Financeiro', 2, true, '{"description":"Eventos financeiros"}'::json, NOW(), NOW()),
    ('notification_category', 'system', 'Sistema', 3, true, '{"description":"Alertas do sistema"}'::json, NOW(), NOW()),
    ('notification_category', 'compliance', 'Compliance', 4, true, '{"description":"Avisos de segurança/compliance"}'::json, NOW(), NOW())
  ON CONFLICT (type, value) DO UPDATE
    SET label = EXCLUDED.label,
        is_active = EXCLUDED.is_active,
        metadata = COALESCE(public.lookups.metadata, EXCLUDED.metadata),
        updated_at = NOW()
  RETURNING lookup_id, value
)
SELECT 1;

WITH upsert_subcategory AS (
  INSERT INTO public.lookups (type, value, label, display_order, is_active, metadata, created_at, updated_at)
  VALUES
    ('notification_subcategory', 'generic', 'Genérica', 1, true, '{"category":"system"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-created', 'Agendamento criado', 2, true, '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-updated', 'Agendamento atualizado', 3, true, '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-cancelled', 'Agendamento cancelado', 4, true, '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'payment-received', 'Pagamento recebido', 5, true, '{"category":"financial"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'invoice-overdue', 'Fatura em atraso', 6, true, '{"category":"financial"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'system-alert', 'Alerta do sistema', 7, true, '{"category":"system"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'security-warning', 'Aviso de segurança', 8, true, '{"category":"compliance"}'::json, NOW(), NOW())
  ON CONFLICT (type, value) DO UPDATE
    SET label = EXCLUDED.label,
        is_active = EXCLUDED.is_active,
        metadata = COALESCE(public.lookups.metadata, EXCLUDED.metadata),
        updated_at = NOW()
  RETURNING lookup_id, value
)
SELECT 1;

WITH category_map AS (
  SELECT value, lookup_id
  FROM public.lookups
  WHERE type = 'notification_category'
),
subcategory_map AS (
  SELECT lookup_id
  FROM public.lookups
  WHERE type = 'notification_subcategory' AND value = 'generic'
)
UPDATE public.system_notifications sn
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
WHERE sn.category_lookup_id IS NULL
  AND EXISTS (SELECT 1 FROM public.system_notifications);

ALTER TABLE public.system_notifications
  ALTER COLUMN category_lookup_id SET NOT NULL;

ALTER TABLE public.memberships
  ADD CONSTRAINT memberships_user_id_users_fk FOREIGN KEY (user_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT memberships_business_id_businesses_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT memberships_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT memberships_role_id_roles_fk FOREIGN KEY (role_id) REFERENCES public.roles (role_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.user_patients
  ADD CONSTRAINT user_patients_user_id_fk FOREIGN KEY (user_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.user_professionals
  ADD CONSTRAINT user_professionals_user_id_fk FOREIGN KEY (user_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.anamnesis_questions
  ADD CONSTRAINT anamnesis_questions_market_vertical_id_fk FOREIGN KEY (market_vertical_id) REFERENCES public.market_verticals (market_vertical_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT anamnesis_questions_created_by_business_id_fk FOREIGN KEY (created_by_business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT anamnesis_questions_created_by_business_unit_id_fk FOREIGN KEY (created_by_business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.anamnesis_question_scopes
  ADD CONSTRAINT fk_question FOREIGN KEY (question_id) REFERENCES public.anamnesis_questions (anamnesis_question_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT fk_business FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT fk_business_unit FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.anamnesis_answers
  ADD CONSTRAINT anamnesis_answers_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT anamnesis_answers_user_patient_id_fk FOREIGN KEY (user_patient_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT anamnesis_answers_anamnesis_question_id_fk FOREIGN KEY (anamnesis_question_id) REFERENCES public.anamnesis_questions (anamnesis_question_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.service_categories
  ADD CONSTRAINT service_categories_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE SET NULL;

ALTER TABLE public.services
  ADD CONSTRAINT services_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE CASCADE,
  ADD CONSTRAINT services_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE SET NULL,
  ADD CONSTRAINT services_service_categorie_id_fk FOREIGN KEY (service_categorie_id) REFERENCES public.service_categories (service_categorie_id) ON UPDATE NO ACTION ON DELETE SET NULL;

ALTER TABLE public.service_packages
  ADD CONSTRAINT service_packages_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT service_packages_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.service_package_items
  ADD CONSTRAINT service_package_items_service_package_id_fk FOREIGN KEY (service_package_id) REFERENCES public.service_packages (service_package_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT service_package_items_service_id_fk FOREIGN KEY (service_id) REFERENCES public.services (service_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.professional_services
  ADD CONSTRAINT professional_services_user_professional_id_fk FOREIGN KEY (user_professional_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE CASCADE,
  ADD CONSTRAINT professional_services_service_id_fk FOREIGN KEY (service_id) REFERENCES public.services (service_id) ON UPDATE NO ACTION ON DELETE CASCADE;

ALTER TABLE public.sales
  ADD CONSTRAINT sales_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT sales_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT sales_user_patient_id_fk FOREIGN KEY (user_patient_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.sale_items
  ADD CONSTRAINT sale_items_sale_id_fk FOREIGN KEY (sale_id) REFERENCES public.sales (sale_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT sale_items_service_id_fk FOREIGN KEY (service_id) REFERENCES public.services (service_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT sale_items_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT sale_items_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.transactions
  ADD CONSTRAINT transactions_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT transactions_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT transactions_sale_id_fk FOREIGN KEY (sale_id) REFERENCES public.sales (sale_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_user_patient_id_fk FOREIGN KEY (user_patient_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointments_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointments_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointments_user_professional_id_fk FOREIGN KEY (user_professional_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointments_service_id_fk FOREIGN KEY (service_id) REFERENCES public.services (service_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointments_sale_item_id_fk FOREIGN KEY (sale_item_id) REFERENCES public.sale_items (sale_item_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.calendar_integrations
  ADD CONSTRAINT calendar_integrations_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT calendar_integrations_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.appointment_integrations
  ADD CONSTRAINT appointment_integrations_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointment_integrations_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointment_integrations_appointment_id_fk FOREIGN KEY (appointment_id) REFERENCES public.appointments (appointment_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT appointment_integrations_calendar_integration_id_fk FOREIGN KEY (calendar_integration_id) REFERENCES public.calendar_integrations (calendar_integration_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.professional_schedules
  ADD CONSTRAINT professional_schedules_user_professional_id_user_professionals_user_professional_id_fk FOREIGN KEY (user_professional_id) REFERENCES public.user_professionals (user_professional_id) ON UPDATE CASCADE ON DELETE SET NULL,
  ADD CONSTRAINT professional_schedules_user_id_users_user_id_fk FOREIGN KEY (user_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.schedule_overrides
  ADD CONSTRAINT schedule_overrides_user_professional_id_fk FOREIGN KEY (user_professional_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT schedule_overrides_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT schedule_overrides_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

ALTER TABLE public.patient_feedbacks
  ADD CONSTRAINT patient_feedbacks_user_patient_id_fk FOREIGN KEY (user_patient_id) REFERENCES public.users (user_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT patient_feedbacks_business_id_fk FOREIGN KEY (business_id) REFERENCES public.businesses (business_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT patient_feedbacks_business_unit_id_fk FOREIGN KEY (business_unit_id) REFERENCES public.business_units (business_unit_id) ON UPDATE NO ACTION ON DELETE NO ACTION,
  ADD CONSTRAINT patient_feedbacks_appointment_id_fk FOREIGN KEY (appointment_id) REFERENCES public.appointments (appointment_id) ON UPDATE NO ACTION ON DELETE NO ACTION;

COMMIT;
