BEGIN;

INSERT INTO market_verticals (name, key, is_active, created_at) VALUES
  ('Estética e Beleza', 'estetica', true, NOW()),
  ('Saúde e Bem-estar', 'saude', true, NOW()),
  ('Fitness e Academia', 'fitness', true, NOW())
ON CONFLICT (name) DO NOTHING;
-- Plans
INSERT INTO plans (name, description, price, billing_cycle, is_active, created_at) VALUES
  ('Start', 'Plano inicial com módulo Sistema', 0.00, 'monthly', true, NOW()),
  ('Scale', 'Plano com Sistema + IA', 0.00, 'monthly', true, NOW())
ON CONFLICT (name) DO NOTHING;

-- Modules
INSERT INTO modules (module_name, module_key, description, created_at) VALUES
  ('Sistema', 'sistema', 'Módulo base do sistema', NOW()),
  ('Sistema+IA', 'sistema_ia', 'Recursos de Inteligência Artificial', NOW())
ON CONFLICT (module_name) DO NOTHING;

-- Plan-Modules
INSERT INTO plan_modules (plan_id, module_id)
SELECT p.plan_id, m.module_id
FROM plans p, modules m
WHERE (p.name = 'Start' AND m.module_name = 'Sistema')
   OR (p.name = 'Scale' AND m.module_name IN ('Sistema', 'Sistema+IA'))
ON CONFLICT (plan_id, module_id) DO NOTHING;

-- Roles com slug
INSERT INTO roles (role_name, slug, description, created_at)
SELECT v.role_name, v.slug, v.description, NOW()
FROM (VALUES
  ('AdminSaas', 'admin-saas', 'Administrador do SaaS (nível plataforma)'),
  ('Admin', 'admin', 'Administrador da organização'),
  ('Recepcionista', 'recepcionista', 'Atendimento e agendamentos'),
  ('Profissional', 'profissional', 'Prestador de procedimentos / profissional'),
  ('Financeiro', 'financeiro', 'Gestão financeira'),
  ('Paciente', 'paciente', 'Paciente da clínica')
) AS v(role_name, slug, description)
WHERE NOT EXISTS (
  SELECT 1 FROM roles r WHERE r.slug = v.slug OR r.role_name = v.role_name
);

-- Permissions de menu
INSERT INTO permissions (permission_name, slug, description, created_at)
SELECT v.permission_name, v.slug, v.description, NOW()
FROM (VALUES
  ('Ver Menu Dashboard', 'ver-menu-dashboard', 'Permissão para visualizar o menu Dashboard'),
  ('Ver Menu Métricas Operacionais', 'ver-menu-metricas-operacionais', 'Permissão para visualizar o menu Métricas Operacionais'),
  ('Ver Menu Financeiro', 'ver-menu-financeiro', 'Permissão para visualizar o menu Financeiro'),
  ('Ver Menu Experiência do Paciente', 'ver-menu-experiencia-do-paciente', 'Permissão para visualizar o menu Experiência do Paciente'),
  ('Ver Menu Agenda', 'ver-menu-agenda', 'Permissão para visualizar o menu Agenda'),
  ('Ver Menu Relatórios', 'ver-menu-relatorios', 'Permissão para visualizar o menu Relatórios'),
  ('Ver Menu Pacientes', 'ver-menu-pacientes', 'Permissão para visualizar o menu Pacientes'),
  ('Ver Menu Procedimentos', 'ver-menu-procedimentos', 'Permissão para visualizar o menu Procedimentos'),
  ('Ver Menu Usuários', 'ver-menu-usuarios', 'Permissão para visualizar o menu Usuários'),
  ('Ver Menu Configurações', 'ver-menu-configuracoes', 'Permissão para visualizar o menu Configurações'),
  ('Ver Menu Comandas', 'ver-menu-comandas', 'Permissão para visualizar o menu Comandas'),
  ('Ver Menu Pacotes', 'ver-menu-pacotes', 'Permissão para visualizar o menu Pacotes'),
  ('Ver Menu API Reference', 'ver-menu-api-reference', 'Permissão para visualizar o menu API Reference')
) AS v(permission_name, slug, description)
ON CONFLICT (slug) DO UPDATE SET
  permission_name = EXCLUDED.permission_name,
  description = EXCLUDED.description;

-- Associações entre roles e permissions de menu
INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-dashboard'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-metricas-operacionais'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-financeiro'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-experiencia-do-paciente'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-agenda'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro', 'recepcionista')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-relatorios'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-pacientes'
WHERE r.slug IN ('admin-saas', 'admin', 'financeiro', 'recepcionista')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-procedimentos'
WHERE r.slug IN ('admin-saas', 'admin')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-usuarios'
WHERE r.slug IN ('admin-saas', 'admin')
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-configuracoes'
WHERE r.slug IN ('admin-saas', 'admin')
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Associar ver-menu-comandas a TODOS os roles EXCETO 'admin-saas' e 'profissional'
INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-comandas'
WHERE r.slug NOT IN ('admin-saas', 'profissional')
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Associar ver-menu-pacotes ao role: admin
INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-pacotes'
WHERE r.slug IN ('admin')
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Associar ver-menu-api-reference aos roles: admin, admin-saas
INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.role_id, p.permission_id, NOW()
FROM roles r
JOIN permissions p ON p.slug = 'ver-menu-api-reference'
WHERE r.slug IN ('admin', 'admin-saas')
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Lookups
INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, created_at) VALUES
  ('status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('status', 'draft', 'Rascunho', 3, true, NULL, NOW()),
  ('user_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('user_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('role_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('role_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('service_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('service_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('service_category_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('service_category_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('appointment_status', 'pending', 'Pendente', 1, true, '#D97706', NOW()),
  ('appointment_status', 'confirmed', 'Confirmado', 2, true, '#059669', NOW()),
  ('appointment_status', 'rescheduled', 'Reagendado', 3, true, '#2563EB', NOW()),
  ('appointment_status', 'completed', 'Concluído', 4, true, '#16A34A', NOW()),
  ('appointment_status', 'canceled', 'Cancelado', 5, true, '#DC2626', NOW()),
  ('appointment_status', 'no_show', 'No-show', 6, true, '#6B7280', NOW()),
  ('transaction_status', 'pending', 'Pendente', 1, true, NULL, NOW()),
  ('transaction_status', 'paid', 'Pago', 2, true, NULL, NOW()),
  ('transaction_status', 'failed', 'Falhou', 3, true, NULL, NOW()),
  ('transaction_status', 'refunded', 'Estornado', 4, true, NULL, NOW()),
  ('plan_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('plan_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('module_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('module_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('notification_status', 'unread', 'Não lida', 1, true, NULL, NOW()),
  ('notification_status', 'read', 'Lida', 2, true, NULL, NOW()),
  ('notification_category', 'appointments', 'Agenda', 1, true, NULL, NOW()),
  ('notification_category', 'financial', 'Financeiro', 2, true, NULL, NOW()),
  ('notification_category', 'system', 'Sistema', 3, true, NULL, NOW()),
  ('notification_category', 'compliance', 'Compliance', 4, true, NULL, NOW()),
  ('notification_subcategory', 'generic', 'Genérica', 1, true, NULL, NOW()),
  ('notification_subcategory', 'booking-created', 'Agendamento criado', 2, true, NULL, NOW()),
  ('notification_subcategory', 'booking-updated', 'Agendamento atualizado', 3, true, NULL, NOW()),
  ('notification_subcategory', 'booking-cancelled', 'Agendamento cancelado', 4, true, NULL, NOW()),
  ('notification_subcategory', 'payment-received', 'Pagamento recebido', 5, true, NULL, NOW()),
  ('notification_subcategory', 'invoice-overdue', 'Fatura em atraso', 6, true, NULL, NOW()),
  ('notification_subcategory', 'system-alert', 'Alerta do sistema', 7, true, NULL, NOW()),
  ('notification_subcategory', 'security-warning', 'Aviso de segurança', 8, true, NULL, NOW()),
  ('patient_origin', 'indication', 'Indicação', 1, true, NULL, NOW()),
  ('patient_origin', 'google_ads', 'Google Ads', 2, true, NULL, NOW()),
  ('patient_origin', 'google_search', 'Google/Busca', 3, true, NULL, NOW()),
  ('patient_origin', 'social_media', 'Redes Sociais', 4, true, NULL, NOW()),
  ('patient_origin', 'instagram', 'Instagram', 5, true, NULL, NOW()),
  ('patient_origin', 'facebook', 'Facebook', 6, true, NULL, NOW()),
  ('patient_origin', 'whatsapp', 'WhatsApp', 7, true, NULL, NOW()),
  ('patient_origin', 'events', 'Eventos', 8, true, NULL, NOW()),
  ('patient_origin', 'partnerships', 'Parcerias', 9, true, NULL, NOW()),
  ('patient_origin', 'website', 'Website', 10, true, NULL, NOW()),
  ('patient_origin', 'others', 'Outros', 99, true, NULL, NOW()),
  ('schedule_status', 'available', 'Disponível', 1, true, NULL, NOW()),
  ('schedule_status', 'unavailable', 'Indisponível', 2, true, NULL, NOW()),
  ('package_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('package_status', 'inactive', 'Inativo', 2, true, NULL, NOW()),
  ('item_status', 'active', 'Ativo', 1, true, NULL, NOW()),
  ('item_status', 'inactive', 'Inativo', 2, true, NULL, NOW())
ON CONFLICT (type, value) DO NOTHING;

INSERT INTO public.lookups (type, value, label, display_order, is_active, color_hex, metadata, updated_at)
VALUES
  ('sale_status', 'open', 'Aberta', 1, true, '#3B82F6', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'quotation', 'Orçamento', 2, true, '#8B5CF6', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'pre_evaluation', 'Pré-avaliação', 3, true, '#6366F1', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'pending', 'Pendente', 4, true, '#F97316', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'partially_paid', 'Parcialmente Pago', 5, true, '#FACC15', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'paid', 'Pago', 6, true, '#10B981', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'cancelled', 'Cancelada', 7, true, '#EF4444', '{"domain":"sales"}'::jsonb, NOW())
ON CONFLICT (type, value) DO UPDATE
SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active,
  color_hex = EXCLUDED.color_hex,
  metadata = COALESCE(public.lookups.metadata, EXCLUDED.metadata),
  updated_at = NOW();

-- Anamnesis global questions by vertical (idempotent)
DO $$
DECLARE
  vert_estetica int;
  vert_saude int;
  vert_podologia int;
BEGIN
  CREATE TEMP TABLE IF NOT EXISTS tmp_demo_credentials (
    email text PRIMARY KEY,
    role_slug text,
    password text
  ) ON COMMIT DROP;
  SELECT market_vertical_id INTO vert_estetica FROM public.market_verticals WHERE key = 'estetica' LIMIT 1;
  SELECT market_vertical_id INTO vert_saude FROM public.market_verticals WHERE key = 'saude' LIMIT 1;
  SELECT market_vertical_id INTO vert_podologia FROM public.market_verticals WHERE key = 'podologia' LIMIT 1;

  IF vert_estetica IS NOT NULL THEN
    -- estética e beleza
    INSERT INTO public.anamnesis_questions (market_vertical_id, question_text, question_type, options, is_required, display_order, is_active, created_at)
    SELECT vert_estetica, q.question_text, q.question_type, q.options, q.is_required, q.display_order, true, NOW()
    FROM (
      VALUES
        ('Possui alergias conhecidas?', 'boolean', NULL::json, true, 1),
        ('Quais alergias?', 'long_text', NULL::json, false, 2),
        ('Está utilizando medicação atualmente?', 'boolean', NULL::json, true, 3),
        ('Qual medicação?', 'long_text', NULL::json, false, 4),
        ('Possui alguma condição dermatológica?', 'boolean', NULL::json, true, 5),
        ('Qual condição?', 'long_text', NULL::json, false, 6),
        ('Está grávida ou amamentando?', 'boolean', NULL::json, false, 7),
        ('Tipo de pele', 'single_choice', '["Normal","Seca","Oleosa","Mista","Sensível"]'::json, false, 8),
        ('Faz uso de ácido na pele?', 'boolean', NULL::json, false, 9),
        ('Objetivo do tratamento estético', 'long_text', NULL::json, false, 10)
    ) AS q(question_text, question_type, options, is_required, display_order)
    WHERE NOT EXISTS (
      SELECT 1
      FROM public.anamnesis_questions aq
      WHERE aq.market_vertical_id = vert_estetica
        AND aq.question_text = q.question_text
        AND aq.created_by_business_id IS NULL
        AND aq.created_by_business_unit_id IS NULL
    );
  END IF;

  IF vert_saude IS NOT NULL THEN
    -- saúde e bem-estar / massoterapia
    INSERT INTO public.anamnesis_questions (market_vertical_id, question_text, question_type, options, is_required, display_order, is_active, created_at)
    SELECT vert_saude, q.question_text, q.question_type, q.options, q.is_required, q.display_order, true, NOW()
    FROM (
      VALUES
        ('Sente dores musculares atualmente?', 'boolean', NULL::json, true, 1),
        ('Localização da dor', 'single_choice', '["Cervical","Dorsal","Lombar","Ombros","Pernas","Braços","Outros"]'::json, false, 2),
        ('Intensidade da dor', 'single_choice', '["Leve","Moderada","Forte"]'::json, false, 3),
        ('Pratica atividades físicas?', 'boolean', NULL::json, false, 4),
        ('Frequência de atividade física', 'single_choice', '["Nenhuma","1-2x/semana","3-4x/semana","5+x/semana"]'::json, false, 5),
        ('Tem alguma restrição ou recomendação médica?', 'boolean', NULL::json, false, 6),
        ('Quais restrições/recomendações?', 'long_text', NULL::json, false, 7),
        ('Nível de estresse atual', 'single_choice', '["Baixo","Médio","Alto"]'::json, false, 8),
        ('Objetivo da sessão (relaxamento, terapêutico, etc.)', 'long_text', NULL::json, false, 9)
    ) AS q(question_text, question_type, options, is_required, display_order)
    WHERE NOT EXISTS (
      SELECT 1
      FROM public.anamnesis_questions aq
      WHERE aq.market_vertical_id = vert_saude
        AND aq.question_text = q.question_text
        AND aq.created_by_business_id IS NULL
        AND aq.created_by_business_unit_id IS NULL
    );
  END IF;

  IF vert_podologia IS NOT NULL THEN
    -- podologia
    INSERT INTO public.anamnesis_questions (market_vertical_id, question_text, question_type, options, is_required, display_order, is_active, created_at)
    SELECT vert_podologia, q.question_text, q.question_type, q.options, q.is_required, q.display_order, true, NOW()
    FROM (
      VALUES
        ('Diabetes diagnosticada?', 'boolean', NULL::json, true, 1),
        ('Problemas de circulação?', 'boolean', NULL::json, false, 2),
        ('Uso de anticoagulantes?', 'boolean', NULL::json, false, 3),
        ('Unhas encravadas atualmente?', 'boolean', NULL::json, false, 4),
        ('Presença de micoses?', 'boolean', NULL::json, false, 5),
        ('Higiene e cuidados diários com os pés', 'long_text', NULL::json, false, 6),
        ('Calçados usados com frequência', 'long_text', NULL::json, false, 7)
    ) AS q(question_text, question_type, options, is_required, display_order)
    WHERE NOT EXISTS (
      SELECT 1
      FROM public.anamnesis_questions aq
      WHERE aq.market_vertical_id = vert_podologia
        AND aq.question_text = q.question_text
        AND aq.created_by_business_id IS NULL
        AND aq.created_by_business_unit_id IS NULL
    );
  END IF;
END $$ LANGUAGE plpgsql;

-- Demo Clinic + Unit + Hours + Categories + Services
DO $$
DECLARE
  mv_id int;
  pl_id int;
  bid int;
  buid int;
  cat_facial_id int;
  cat_corporal_id int;
  cat_relax_id int;
  cat_dermo_id int;
  role_admin_id int;
  role_reception_id int;
  role_professional_id int;
  role_patient_id int;
  admin_user_id uuid;
  recep_user_id uuid;
  professional_user_id uuid;
  professional_id int; -- user_professional_id (integer) do profissional
  patient_user_id uuid;
  patient2_user_id uuid;
  service_facial_id int;
  service_corporal_id int;
  service_massage_id int;
  service_dermo_id int;
  service_package_id_value int;
  sale1_id int;
  sale2_id int;
  sale_item1_id int;
  sale_item2_id int;
  appointment1_id int;
  appointment2_id int;
  feedback1_id int;
  question_skin_id int;
  question_health_id int;
  default_demo_password text := 'Demo@123';
  role_slug_value text;
  demo_user_record RECORD;
  package_entry RECORD;
  package_item jsonb;
  package_service_id int;
  package_service_category_id int;
  package_items_count int;
  package_default_price numeric(10,2);
  package_item_price numeric(10,2);
  package_item_quantity int;
  package_service_name text;
BEGIN
  SELECT market_vertical_id INTO mv_id FROM public.market_verticals WHERE key = 'estetica' LIMIT 1;
  SELECT plan_id INTO pl_id FROM public.plans WHERE name = 'Start' LIMIT 1;

  IF NOT EXISTS (SELECT 1 FROM public.businesses WHERE name = 'Demo Clinic') THEN
    INSERT INTO public.businesses (market_vertical_id, name, plan_id, domain, slug, created_at)
    VALUES (mv_id, 'Demo Clinic', pl_id, 'demo.clinic', 'demo-clinic', NOW());
  END IF;

  SELECT business_id INTO bid FROM public.businesses WHERE name = 'Demo Clinic' LIMIT 1;

  IF NOT EXISTS (
    SELECT 1 FROM public.business_units WHERE business_id = bid AND name = 'Demo Unit'
  ) THEN
    INSERT INTO public.business_units (business_id, name, email, created_at)
    VALUES (bid, 'Demo Unit', 'demo-unit@demo.clinic', NOW());
  END IF;

  SELECT business_unit_id INTO buid FROM public.business_units WHERE business_id = bid AND name = 'Demo Unit' LIMIT 1;

  FOR day IN 1..5 LOOP
    INSERT INTO public.business_unit_hours (business_unit_id, day_of_week, opening_time, closing_time, is_closed, created_at)
    VALUES (buid, day, '08:00', '20:00', false, NOW())
    ON CONFLICT (business_unit_id, day_of_week) DO NOTHING;
  END LOOP;

  INSERT INTO public.business_unit_hours (business_unit_id, day_of_week, opening_time, closing_time, is_closed, created_at)
  VALUES (buid, 6, '09:00', '16:00', false, NOW())
  ON CONFLICT (business_unit_id, day_of_week) DO NOTHING;

  INSERT INTO public.business_unit_hours (business_unit_id, day_of_week, opening_time, closing_time, is_closed, created_at)
  VALUES (buid, 0, NULL, NULL, true, NOW())
  ON CONFLICT (business_unit_id, day_of_week) DO NOTHING;

  -- Identificadores de roles
  SELECT role_id INTO role_admin_id FROM public.roles WHERE slug = 'admin' LIMIT 1;
  SELECT role_id INTO role_reception_id FROM public.roles WHERE slug = 'recepcionista' LIMIT 1;
  SELECT role_id INTO role_professional_id FROM public.roles WHERE slug = 'profissional' LIMIT 1;
  SELECT role_id INTO role_patient_id FROM public.roles WHERE slug = 'paciente' LIMIT 1;

  -- Usuário Admin Demo
  SELECT user_id INTO admin_user_id FROM public.users WHERE email = 'demo-admin@demo.clinic' LIMIT 1;
  IF admin_user_id IS NULL THEN
    INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
    VALUES ('Demo Admin', 'demo-admin@demo.clinic', '(31) 98888-1000', '123.456.789-00', '1985-03-15'::date, NOW(), true, NOW())
    RETURNING user_id INTO admin_user_id;
  ELSE
    UPDATE public.users
    SET cpf = COALESCE(cpf, '123.456.789-00'),
        birth_date = COALESCE(birth_date, '1985-03-15'::date),
        email_verified_at = COALESCE(email_verified_at, NOW()),
        updated_at = NOW()
    WHERE user_id = admin_user_id
      AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
  END IF;

  INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
  VALUES (admin_user_id, bid, buid, role_admin_id, 'active', NOW())
  ON CONFLICT (user_id, business_id) DO NOTHING;

  INSERT INTO tmp_demo_credentials (email, role_slug, password)
  VALUES ('demo-admin@demo.clinic', 'admin', default_demo_password)
  ON CONFLICT (email) DO NOTHING;

  -- Usuário Recepcionista Demo
  SELECT user_id INTO recep_user_id FROM public.users WHERE email = 'demo-reception@demo.clinic' LIMIT 1;
  IF recep_user_id IS NULL THEN
    INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
    VALUES ('Demo Receptionist', 'demo-reception@demo.clinic', '(31) 97777-2000', '234.567.890-11', '1990-07-22'::date, NOW(), true, NOW())
    RETURNING user_id INTO recep_user_id;
  ELSE
    UPDATE public.users
    SET cpf = COALESCE(cpf, '234.567.890-11'),
        birth_date = COALESCE(birth_date, '1990-07-22'::date),
        email_verified_at = COALESCE(email_verified_at, NOW()),
        updated_at = NOW()
    WHERE user_id = recep_user_id
      AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
  END IF;

  INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
  VALUES (recep_user_id, bid, buid, role_reception_id, 'active', NOW())
  ON CONFLICT (user_id, business_id) DO NOTHING;

  INSERT INTO tmp_demo_credentials (email, role_slug, password)
  VALUES ('demo-reception@demo.clinic', 'recepcionista', default_demo_password)
  ON CONFLICT (email) DO NOTHING;

  -- Usuário Profissional Demo
  SELECT user_id INTO professional_user_id FROM public.users WHERE email = 'demo-professional@demo.clinic' LIMIT 1;
  IF professional_user_id IS NULL THEN
    INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
    VALUES ('Dra. Demo Profissional', 'demo-professional@demo.clinic', '(31) 96666-3000', '345.678.901-22', '1988-11-05'::date, NOW(), true, NOW())
    RETURNING user_id INTO professional_user_id;
  ELSE
    UPDATE public.users
    SET cpf = COALESCE(cpf, '345.678.901-22'),
        birth_date = COALESCE(birth_date, '1988-11-05'::date),
        email_verified_at = COALESCE(email_verified_at, NOW()),
        updated_at = NOW()
    WHERE user_id = professional_user_id
      AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
  END IF;

  INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
  VALUES (professional_user_id, bid, buid, role_professional_id, 'active', NOW())
  ON CONFLICT (user_id, business_id) DO NOTHING;

  INSERT INTO tmp_demo_credentials (email, role_slug, password)
  VALUES ('demo-professional@demo.clinic', 'profissional', default_demo_password)
  ON CONFLICT (email) DO NOTHING;

  IF NOT EXISTS (SELECT 1 FROM public.user_professionals WHERE user_id = professional_user_id) THEN
    INSERT INTO public.user_professionals (user_id, bio, specialization, license_number, created_at)
    VALUES (professional_user_id, 'Especialista em estética avançada com 10 anos de experiência.', 'Esteticista', 'CRBM-12345', NOW());
  END IF;
  
  -- Busca o user_professional_id (integer) a partir do user_id (uuid)
  SELECT user_professional_id INTO professional_id FROM public.user_professionals WHERE user_id = professional_user_id LIMIT 1;

  -- Usuário Paciente Demo
  SELECT user_id INTO patient_user_id FROM public.users WHERE email = 'demo-patient@demo.clinic' LIMIT 1;
  IF patient_user_id IS NULL THEN
    INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
    VALUES ('Paciente Demo', 'demo-patient@demo.clinic', '(31) 95555-4000', '456.789.012-33', '1992-05-18'::date, NOW(), true, NOW())
    RETURNING user_id INTO patient_user_id;
  ELSE
    UPDATE public.users
    SET cpf = COALESCE(cpf, '456.789.012-33'),
        birth_date = COALESCE(birth_date, '1992-05-18'::date),
        email_verified_at = COALESCE(email_verified_at, NOW()),
        updated_at = NOW()
    WHERE user_id = patient_user_id
      AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
  END IF;

  INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
  VALUES (patient_user_id, bid, buid, role_patient_id, 'active', NOW())
  ON CONFLICT (user_id, business_id) DO NOTHING;

  INSERT INTO tmp_demo_credentials (email, role_slug, password)
  VALUES ('demo-patient@demo.clinic', 'paciente', default_demo_password)
  ON CONFLICT (email) DO NOTHING;

  IF NOT EXISTS (SELECT 1 FROM public.user_patients WHERE user_id = patient_user_id) THEN
    INSERT INTO public.user_patients (
      user_id, emergency_contact_name, emergency_contact_phone, origin,
      notes_private, notes_public,
      address_street, address_number, address_complement, address_neighborhood, address_city, address_state, address_zip_code,
      created_at
    )
    VALUES (
      patient_user_id, 'Ana Contato', '(31) 91234-5678', 'instagram',
      'Paciente possui histórico de alergia a alguns produtos. Preferência por tratamentos suaves.',
      'Paciente muito satisfeita com os resultados anteriores. Sempre pontual.',
      'Rua das Flores', '123', 'Apto 45', 'Centro', 'Belo Horizonte', 'MG', '30130-000',
      NOW()
    );
  ELSE
    UPDATE public.user_patients
    SET notes_private = COALESCE(notes_private, 'Paciente possui histórico de alergia a alguns produtos. Preferência por tratamentos suaves.'),
        notes_public = COALESCE(notes_public, 'Paciente muito satisfeita com os resultados anteriores. Sempre pontual.'),
        address_street = COALESCE(address_street, 'Rua das Flores'),
        address_number = COALESCE(address_number, '123'),
        address_complement = COALESCE(address_complement, 'Apto 45'),
        address_neighborhood = COALESCE(address_neighborhood, 'Centro'),
        address_city = COALESCE(address_city, 'Belo Horizonte'),
        address_state = COALESCE(address_state, 'MG'),
        address_zip_code = COALESCE(address_zip_code, '30130-000'),
        updated_at = NOW()
    WHERE user_id = patient_user_id
      AND (notes_private IS NULL OR notes_public IS NULL OR address_street IS NULL);
  END IF;

  -- Paciente adicional para cenários de teste
  SELECT user_id INTO patient2_user_id FROM public.users WHERE email = 'demo-patient2@demo.clinic' LIMIT 1;
  IF patient2_user_id IS NULL THEN
    INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
    VALUES ('Paciente Demo 2', 'demo-patient2@demo.clinic', '(31) 94444-5000', '567.890.123-44', '1987-09-12'::date, NOW(), true, NOW())
    RETURNING user_id INTO patient2_user_id;
  ELSE
    UPDATE public.users
    SET cpf = COALESCE(cpf, '567.890.123-44'),
        birth_date = COALESCE(birth_date, '1987-09-12'::date),
        email_verified_at = COALESCE(email_verified_at, NOW()),
        updated_at = NOW()
    WHERE user_id = patient2_user_id
      AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
  END IF;

  INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
  VALUES (patient2_user_id, bid, buid, role_patient_id, 'active', NOW())
  ON CONFLICT (user_id, business_id) DO NOTHING;

  INSERT INTO tmp_demo_credentials (email, role_slug, password)
  VALUES ('demo-patient2@demo.clinic', 'paciente', default_demo_password)
  ON CONFLICT (email) DO NOTHING;

  IF NOT EXISTS (SELECT 1 FROM public.user_patients WHERE user_id = patient2_user_id) THEN
    INSERT INTO public.user_patients (
      user_id, emergency_contact_name, emergency_contact_phone, origin,
      notes_private, notes_public,
      address_street, address_number, address_complement, address_neighborhood, address_city, address_state, address_zip_code,
      created_at
    )
    VALUES (
      patient2_user_id, 'Bruno Contato', '(31) 98765-4321', 'indication',
      'Paciente novo, primeira consulta. Sem histórico conhecido.',
      'Paciente chegou por indicação. Interessado em tratamentos faciais.',
      'Avenida Paulista', '456', 'Sala 12', 'Savassi', 'Belo Horizonte', 'MG', '30130-100',
      NOW()
    );
  ELSE
    UPDATE public.user_patients
    SET notes_private = COALESCE(notes_private, 'Paciente novo, primeira consulta. Sem histórico conhecido.'),
        notes_public = COALESCE(notes_public, 'Paciente chegou por indicação. Interessado em tratamentos faciais.'),
        address_street = COALESCE(address_street, 'Avenida Paulista'),
        address_number = COALESCE(address_number, '456'),
        address_complement = COALESCE(address_complement, 'Sala 12'),
        address_neighborhood = COALESCE(address_neighborhood, 'Savassi'),
        address_city = COALESCE(address_city, 'Belo Horizonte'),
        address_state = COALESCE(address_state, 'MG'),
        address_zip_code = COALESCE(address_zip_code, '30130-100'),
        updated_at = NOW()
    WHERE user_id = patient2_user_id
      AND (notes_private IS NULL OR notes_public IS NULL OR address_street IS NULL);
  END IF;

  -- Categorias e Procedimentos
  PERFORM 1 FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Estética Facial';
  IF NOT FOUND THEN
    INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at) VALUES (bid, buid, 'Estética Facial', true, NOW());
  END IF;
  SELECT service_categorie_id INTO cat_facial_id FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Estética Facial' LIMIT 1;

  PERFORM 1 FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Estética Corporal';
  IF NOT FOUND THEN
    INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at) VALUES (bid, buid, 'Estética Corporal', true, NOW());
  END IF;
  SELECT service_categorie_id INTO cat_corporal_id FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Estética Corporal' LIMIT 1;

  PERFORM 1 FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Relaxamento';
  IF NOT FOUND THEN
    INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at) VALUES (bid, buid, 'Relaxamento', true, NOW());
  END IF;
  SELECT service_categorie_id INTO cat_relax_id FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Relaxamento' LIMIT 1;

  PERFORM 1 FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Dermatologia Preventiva';
  IF NOT FOUND THEN
    INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at) VALUES (bid, buid, 'Dermatologia Preventiva', true, NOW());
  END IF;
  SELECT service_categorie_id INTO cat_dermo_id FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = 'Dermatologia Preventiva' LIMIT 1;

  SELECT service_id INTO service_facial_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = 'Limpeza de Pele' LIMIT 1;
  IF service_facial_id IS NULL THEN
    INSERT INTO public.services (business_id, business_unit_id, service_categorie_id, name, description, duration_minutes, price, min_sessions, max_sessions, pre_service_recommendations, post_service_recommendations, is_active, created_at)
    VALUES (
      bid, buid, cat_facial_id, 'Limpeza de Pele', 'Limpeza facial profunda com hidratação.', 60, 150.00, 1, 1,
      'Evite usar maquiagem no dia do procedimento. Chegue com a pele limpa, sem produtos. Evite exposição solar nas 48h anteriores. Informe sobre uso de ácidos ou medicamentos tópicos.',
      'Evite exposição solar direta por 48 horas. Use protetor solar FPS 50+ diariamente. Não use ácidos ou esfoliantes por 3 dias. Mantenha a pele hidratada. Evite banhos muito quentes nas primeiras 24h.',
      true, NOW()
    )
    RETURNING service_id INTO service_facial_id;
  ELSE
    UPDATE public.services
    SET pre_service_recommendations = 'Evite usar maquiagem no dia do procedimento. Chegue com a pele limpa, sem produtos. Evite exposição solar nas 48h anteriores. Informe sobre uso de ácidos ou medicamentos tópicos.',
        post_service_recommendations = 'Evite exposição solar direta por 48 horas. Use protetor solar FPS 50+ diariamente. Não use ácidos ou esfoliantes por 3 dias. Mantenha a pele hidratada. Evite banhos muito quentes nas primeiras 24h.',
        updated_at = NOW()
    WHERE service_id = service_facial_id
      AND (pre_service_recommendations IS NULL OR post_service_recommendations IS NULL);
  END IF;

  SELECT service_id INTO service_corporal_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = 'Drenagem Linfática' LIMIT 1;
  IF service_corporal_id IS NULL THEN
    INSERT INTO public.services (business_id, business_unit_id, service_categorie_id, name, description, duration_minutes, price, min_sessions, max_sessions, pre_service_recommendations, post_service_recommendations, is_active, created_at)
    VALUES (
      bid, buid, cat_corporal_id, 'Drenagem Linfática', 'Sessão corporal completa com foco em retenção de líquidos.', 75, 220.00, 1, 1,
      'Beba bastante água nas 24h anteriores. Evite refeições pesadas 2h antes. Use roupas confortáveis. Informe sobre gestação, hipertensão ou problemas circulatórios.',
      'Beba pelo menos 2 litros de água nas próximas 24h. Evite atividades físicas intensas por 6 horas. Mantenha-se hidratado. Evite banhos muito quentes. Siga uma alimentação leve e balanceada.',
      true, NOW()
    )
    RETURNING service_id INTO service_corporal_id;
  ELSE
    UPDATE public.services
    SET pre_service_recommendations = 'Beba bastante água nas 24h anteriores. Evite refeições pesadas 2h antes. Use roupas confortáveis. Informe sobre gestação, hipertensão ou problemas circulatórios.',
        post_service_recommendations = 'Beba pelo menos 2 litros de água nas próximas 24h. Evite atividades físicas intensas por 6 horas. Mantenha-se hidratado. Evite banhos muito quentes. Siga uma alimentação leve e balanceada.',
        updated_at = NOW()
    WHERE service_id = service_corporal_id
      AND (pre_service_recommendations IS NULL OR post_service_recommendations IS NULL);
  END IF;

  SELECT service_id INTO service_massage_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = 'Massagem Relaxante' LIMIT 1;
  IF service_massage_id IS NULL THEN
    INSERT INTO public.services (business_id, business_unit_id, service_categorie_id, name, description, duration_minutes, price, min_sessions, max_sessions, pre_service_recommendations, post_service_recommendations, is_active, created_at)
    VALUES (
      bid, buid, cat_relax_id, 'Massagem Relaxante', 'Massagem com óleos essenciais para alívio de tensões.', 50, 180.00, 1, 1,
      'Evite refeições pesadas 1h antes. Use roupas confortáveis. Informe sobre alergias a óleos essenciais. Avise sobre lesões, dores ou condições médicas.',
      'Descanse por 30 minutos após a sessão. Beba água para auxiliar na eliminação de toxinas. Evite banhos muito quentes nas próximas 2 horas. Mantenha-se aquecido.',
      true, NOW()
    )
    RETURNING service_id INTO service_massage_id;
  ELSE
    UPDATE public.services
    SET pre_service_recommendations = 'Evite refeições pesadas 1h antes. Use roupas confortáveis. Informe sobre alergias a óleos essenciais. Avise sobre lesões, dores ou condições médicas.',
        post_service_recommendations = 'Descanse por 30 minutos após a sessão. Beba água para auxiliar na eliminação de toxinas. Evite banhos muito quentes nas próximas 2 horas. Mantenha-se aquecido.',
        updated_at = NOW()
    WHERE service_id = service_massage_id
      AND (pre_service_recommendations IS NULL OR post_service_recommendations IS NULL);
  END IF;

  SELECT service_id INTO service_dermo_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = 'Consulta Preventiva de Pele' LIMIT 1;
  IF service_dermo_id IS NULL THEN
    INSERT INTO public.services (business_id, business_unit_id, service_categorie_id, name, description, duration_minutes, price, min_sessions, max_sessions, pre_service_recommendations, post_service_recommendations, is_active, created_at)
    VALUES (
      bid, buid, cat_dermo_id, 'Consulta Preventiva de Pele', 'Consulta especializada com avaliação completa da pele.', 45, 200.00, 1, 1,
      'Venha com a pele limpa, sem maquiagem. Traga lista de medicamentos e produtos que usa. Informe sobre histórico de alergias. Evite exposição solar nas 48h anteriores.',
      'Siga as recomendações do profissional. Use os produtos indicados conforme prescrição. Mantenha rotina de cuidados diários. Retorne para acompanhamento conforme agendado. Use protetor solar diariamente.',
      true, NOW()
    )
    RETURNING service_id INTO service_dermo_id;
  ELSE
    UPDATE public.services
    SET pre_service_recommendations = 'Venha com a pele limpa, sem maquiagem. Traga lista de medicamentos e produtos que usa. Informe sobre histórico de alergias. Evite exposição solar nas 48h anteriores.',
        post_service_recommendations = 'Siga as recomendações do profissional. Use os produtos indicados conforme prescrição. Mantenha rotina de cuidados diários. Retorne para acompanhamento conforme agendado. Use protetor solar diariamente.',
        updated_at = NOW()
    WHERE service_id = service_dermo_id
      AND (pre_service_recommendations IS NULL OR post_service_recommendations IS NULL);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.professional_services WHERE user_professional_id = professional_user_id AND service_id = service_facial_id) THEN
    INSERT INTO public.professional_services (user_professional_id, service_id, created_at)
    VALUES (professional_user_id, service_facial_id, NOW());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.professional_services WHERE user_professional_id = professional_user_id AND service_id = service_corporal_id) THEN
    INSERT INTO public.professional_services (user_professional_id, service_id, created_at)
    VALUES (professional_user_id, service_corporal_id, NOW());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.professional_services WHERE user_professional_id = professional_user_id AND service_id = service_massage_id) THEN
    INSERT INTO public.professional_services (user_professional_id, service_id, created_at)
    VALUES (professional_user_id, service_massage_id, NOW());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.professional_services WHERE user_professional_id = professional_user_id AND service_id = service_dermo_id) THEN
    INSERT INTO public.professional_services (user_professional_id, service_id, created_at)
    VALUES (professional_user_id, service_dermo_id, NOW());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.service_packages WHERE business_id = bid AND name = 'Programa Facial Premium') THEN
    INSERT INTO public.service_packages (business_id, business_unit_id, name, description, total_price, is_active, created_at)
    VALUES (bid, buid, 'Programa Facial Premium', 'Pacote com três sessões faciais e acompanhamento especializado.', 0.00, true, NOW())
    RETURNING public.service_packages.service_package_id INTO service_package_id_value;
  ELSE
    SELECT public.service_packages.service_package_id INTO service_package_id_value
    FROM public.service_packages
    WHERE business_id = bid AND name = 'Programa Facial Premium'
    LIMIT 1;
  END IF;

  IF service_package_id_value IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1
      FROM public.service_package_items spi
      WHERE spi.service_package_id = service_package_id_value
        AND spi.service_id = service_facial_id
    ) THEN
      SELECT price INTO package_item_price
      FROM public.services
      WHERE service_id = service_facial_id
      LIMIT 1;

      package_item_price := COALESCE(package_item_price, 0);

      INSERT INTO public.service_package_items (
        service_package_id,
        service_id,
        quantity,
        unit_price,
        discount_amount,
        total_price,
        created_at
      )
      VALUES (
        service_package_id_value,
        service_facial_id,
        2,
        package_item_price,
        0,
        package_item_price * 2,
        NOW()
      );
    END IF;
    IF NOT EXISTS (
      SELECT 1
      FROM public.service_package_items spi
      WHERE spi.service_package_id = service_package_id_value
        AND spi.service_id = service_massage_id
    ) THEN
      SELECT price INTO package_item_price
      FROM public.services
      WHERE service_id = service_massage_id
      LIMIT 1;

      package_item_price := COALESCE(package_item_price, 0);

      INSERT INTO public.service_package_items (
        service_package_id,
        service_id,
        quantity,
        unit_price,
        discount_amount,
        total_price,
        created_at
      )
      VALUES (
        service_package_id_value,
        service_massage_id,
        1,
        package_item_price,
        0,
        package_item_price,
        NOW()
      );
    END IF;
    
    -- Atualizar total_price do pacote com a soma dos itens
    UPDATE public.service_packages
    SET total_price = (
      SELECT COALESCE(SUM(total_price), 0)
      FROM public.service_package_items
      WHERE service_package_id = service_package_id_value
    ),
    updated_at = NOW()
    WHERE service_package_id = service_package_id_value;
  END IF;

  FOR package_entry IN
    SELECT *
    FROM (
      VALUES
        ('Corporal Detox Deluxe', 'Pacote corporal intensivo com foco em drenagem e tonificação.', 800.00, '[{"service":"Modeladora 360","quantity":2},{"service":"Drenagem Redutora com Termoterapia","quantity":1},{"service":"Pump Up Glúteos","quantity":1}]'::jsonb),
        ('Relax & Glow Combo', 'Combinação equilibrada entre esfoliação, relaxamento e reflexologia.', 650.00, '[{"service":"Peeling de Diamante","quantity":1},{"service":"Massagem com Aromaterapia","quantity":1},{"service":"Reflexologia Podal","quantity":1}]'::jsonb),
        ('Laser Total Care', 'Tratamento completo de fototerapia para rosto e corpo.', 1180.00, '[{"service":"Depilação a Laser Full Legs","quantity":1},{"service":"Laser Rejuvenescimento Facial","quantity":1},{"service":"Laser Capilar","quantity":1}]'::jsonb),
        ('Functional Recovery Pack', 'Programa de reabilitação funcional e liberação miofascial.', 940.00, '[{"service":"Reabilitação Pós Operatória","quantity":2},{"service":"Liberação Miofascial Avançada","quantity":1},{"service":"Treino Funcional Personalizado","quantity":1}]'::jsonb),
        ('Podal Complete Care', 'Sequência completa para saúde e bem-estar dos pés.', 560.00, '[{"service":"Tratamento de Onicomicose","quantity":1},{"service":"Desencravamento Avançado","quantity":1},{"service":"Spa dos Pés Detox","quantity":1}]'::jsonb)
    ) AS packages(name, description, total_price, items_json)
  LOOP
    SELECT service_package_id INTO service_package_id_value
    FROM public.service_packages
    WHERE business_id = bid AND business_unit_id = buid AND name = package_entry.name
    LIMIT 1;

    IF service_package_id_value IS NULL THEN
      INSERT INTO public.service_packages (business_id, business_unit_id, name, description, total_price, is_active, created_at)
      VALUES (bid, buid, package_entry.name, package_entry.description, 0.00, true, NOW())
      RETURNING public.service_packages.service_package_id INTO service_package_id_value;
    ELSE
      UPDATE public.service_packages
      SET description = package_entry.description,
          updated_at = NOW()
      WHERE service_package_id = service_package_id_value;
    END IF;

    IF service_package_id_value IS NOT NULL THEN
      package_items_count := jsonb_array_length(package_entry.items_json);
      FOR package_item IN SELECT * FROM jsonb_array_elements(package_entry.items_json)
      LOOP
        package_service_name := package_item->>'service';

        SELECT service_id INTO package_service_id
        FROM public.services
        WHERE business_id = bid AND business_unit_id = buid AND name = package_service_name
        LIMIT 1;

        IF package_service_id IS NULL THEN
          SELECT service_categorie_id INTO package_service_category_id
          FROM public.service_categories
          WHERE business_id = bid AND business_unit_id = buid AND name = 'Demo Package Services'
          LIMIT 1;

          IF package_service_category_id IS NULL THEN
            INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at)
            VALUES (bid, buid, 'Demo Package Services', true, NOW())
            RETURNING service_categorie_id INTO package_service_category_id;
          END IF;

          -- Calcular preço padrão baseado no preço do pacote dividido pela quantidade de itens
          -- Mas se o serviço já existe, usar seu preço real
          package_default_price := COALESCE(package_entry.total_price, 0)::numeric / GREATEST(package_items_count, 1);

          INSERT INTO public.services (
            business_id,
            business_unit_id,
            service_categorie_id,
            name,
            description,
            duration_minutes,
            price,
            min_sessions,
            max_sessions,
            pre_service_recommendations,
            post_service_recommendations,
            is_active,
            created_at
          )
          VALUES (
            bid,
            buid,
            package_service_category_id,
            package_service_name,
            CONCAT('Procedimento demonstrativo vinculado ao pacote ', package_entry.name),
            60,
            package_default_price,
            1,
            1,
            'Siga as orientações pré-procedimento conforme indicado pelo profissional. Chegue com a pele/área limpa. Informe sobre condições médicas ou uso de medicamentos.',
            'Siga as recomendações pós-procedimento conforme orientado pelo profissional. Mantenha os cuidados indicados. Retorne para as próximas sessões conforme agendado.',
            true,
            NOW()
          )
          RETURNING service_id INTO package_service_id;
        END IF;

        SELECT price INTO package_item_price
        FROM public.services
        WHERE service_id = package_service_id
        LIMIT 1;

        package_item_quantity := GREATEST(COALESCE((package_item->>'quantity')::int, 1), 1);
        package_item_price := COALESCE(package_item_price, package_default_price);

        IF package_service_id IS NOT NULL THEN
          IF NOT EXISTS (
            SELECT 1
            FROM public.service_package_items spi
            WHERE spi.service_package_id = service_package_id_value
              AND spi.service_id = package_service_id
          ) THEN
            INSERT INTO public.service_package_items (
              service_package_id,
              service_id,
              quantity,
              unit_price,
              discount_amount,
              total_price,
              created_at
            )
            VALUES (
              service_package_id_value,
              package_service_id,
              package_item_quantity,
              package_item_price,
              0,
              package_item_price * package_item_quantity,
              NOW()
            );
          ELSE
            UPDATE public.service_package_items
            SET quantity = package_item_quantity,
                unit_price = package_item_price,
                total_price = package_item_price * package_item_quantity,
                updated_at = NOW()
            WHERE service_package_id = service_package_id_value
              AND service_id = package_service_id;
          END IF;
        END IF;
      END LOOP;
      
      -- Atualizar total_price do pacote com a soma dos itens
      UPDATE public.service_packages
      SET total_price = (
        SELECT COALESCE(SUM(total_price), 0)
        FROM public.service_package_items
        WHERE service_package_id = service_package_id_value
      ),
      updated_at = NOW()
      WHERE service_package_id = service_package_id_value;
    END IF;
  END LOOP;

  -- Agenda do profissional
  IF NOT EXISTS (
    SELECT 1 FROM public.professional_schedules
    WHERE business_id = bid AND business_unit_id = buid AND user_professional_id = professional_id AND day_of_week = 1
  ) THEN
    INSERT INTO public.professional_schedules (business_id, business_unit_id, user_professional_id, user_id, day_of_week, period_type, start_time, end_time, created_at)
    VALUES (bid, buid, professional_id, professional_user_id, 1, 'morning', '09:00', '17:00', NOW());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.professional_schedules
    WHERE business_id = bid AND business_unit_id = buid AND user_professional_id = professional_id AND day_of_week = 3
  ) THEN
    INSERT INTO public.professional_schedules (business_id, business_unit_id, user_professional_id, user_id, day_of_week, period_type, start_time, end_time, created_at)
    VALUES (bid, buid, professional_id, professional_user_id, 3, 'afternoon', '12:00', '18:00', NOW());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.professional_schedules
    WHERE business_id = bid AND business_unit_id = buid AND user_professional_id = professional_id AND day_of_week = 2
  ) THEN
    INSERT INTO public.professional_schedules (business_id, business_unit_id, user_professional_id, user_id, day_of_week, period_type, start_time, end_time, created_at)
    VALUES (bid, buid, professional_id, professional_user_id, 2, 'afternoon', '12:00', '18:00', NOW());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.professional_schedules
    WHERE business_id = bid AND business_unit_id = buid AND user_professional_id = professional_id AND day_of_week = 4
  ) THEN
    INSERT INTO public.professional_schedules (business_id, business_unit_id, user_professional_id, user_id, day_of_week, period_type, start_time, end_time, created_at)
    VALUES (bid, buid, professional_id, professional_user_id, 4, 'afternoon', '13:00', '17:00', NOW());
  END IF;

  -- Exceção de agenda: 3 dias a partir de hoje às 15:00
  IF NOT EXISTS (
    SELECT 1 FROM public.schedule_overrides
    WHERE business_id = bid AND business_unit_id = buid AND user_professional_id = professional_user_id
      AND start_time = (CURRENT_DATE + INTERVAL '3 days' + TIME '15:00:00')::timestamp
  ) THEN
    INSERT INTO public.schedule_overrides (business_id, business_unit_id, user_professional_id, start_time, end_time, reason, notes, created_at)
    VALUES (bid, buid, professional_user_id, (CURRENT_DATE + INTERVAL '3 days' + TIME '15:00:00')::timestamp, (CURRENT_DATE + INTERVAL '3 days' + TIME '17:00:00')::timestamp, 'Workshop externo', 'Horário reservado para treinamento.', NOW());
  END IF;

  -- Vendas e agendamentos
  SELECT sale_id INTO sale1_id FROM public.sales WHERE business_id = bid AND notes = 'Venda inicial demo - pacote facial' LIMIT 1;
  IF sale1_id IS NULL THEN
    INSERT INTO public.sales (business_id, business_unit_id, user_patient_id, total_amount, discount_amount, final_amount, status, notes, created_at)
    VALUES (bid, buid, patient_user_id, 0.00, 20.00, 0.00, 'paid', 'Venda inicial demo - pacote facial', NOW())
    RETURNING sale_id INTO sale1_id;
  END IF;

  IF sale1_id IS NOT NULL THEN
    SELECT sale_item_id INTO sale_item1_id FROM public.sale_items WHERE sale_id = sale1_id AND service_id = service_facial_id LIMIT 1;
    IF sale_item1_id IS NULL THEN
      SELECT price INTO package_item_price FROM public.services WHERE service_id = service_facial_id LIMIT 1;
      INSERT INTO public.sale_items (business_id, business_unit_id, sale_id, service_id, quantity, unit_price, total_price, created_at)
      VALUES (bid, buid, sale1_id, service_facial_id, 1, COALESCE(package_item_price, 150.00), COALESCE(package_item_price, 150.00), NOW())
      RETURNING sale_item_id INTO sale_item1_id;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM public.sale_items WHERE sale_id = sale1_id AND service_id = service_massage_id) THEN
      SELECT price INTO package_item_price FROM public.services WHERE service_id = service_massage_id LIMIT 1;
      INSERT INTO public.sale_items (business_id, business_unit_id, sale_id, service_id, quantity, unit_price, total_price, created_at)
      VALUES (bid, buid, sale1_id, service_massage_id, 1, COALESCE(package_item_price, 180.00), COALESCE(package_item_price, 180.00), NOW())
      RETURNING sale_item_id INTO sale_item2_id;
    ELSE
      SELECT sale_item_id INTO sale_item2_id FROM public.sale_items WHERE sale_id = sale1_id AND service_id = service_massage_id LIMIT 1;
    END IF;

    -- Atualizar total_amount e final_amount da venda com a soma dos itens e desconto
    UPDATE public.sales
    SET total_amount = (
      SELECT COALESCE(SUM(total_price), 0)
      FROM public.sale_items
      WHERE sale_id = sale1_id
    ),
    final_amount = (
      SELECT COALESCE(SUM(total_price), 0)
      FROM public.sale_items
      WHERE sale_id = sale1_id
    ) - COALESCE(discount_amount, 0),
    updated_at = NOW()
    WHERE sale_id = sale1_id;

    IF NOT EXISTS (SELECT 1 FROM public.transactions WHERE sale_id = sale1_id) THEN
      INSERT INTO public.transactions (business_id, business_unit_id, sale_id, amount, payment_method, status, transaction_date, external_payment_id, created_at)
      SELECT bid, buid, sale1_id, final_amount, 'credit_card', 'paid', NOW(), 'PAY-DEMO-001', NOW()
      FROM public.sales
      WHERE sale_id = sale1_id;
    END IF;
  END IF;

  SELECT sale_id INTO sale2_id FROM public.sales WHERE business_id = bid AND notes = 'Venda sessão avulsa corporais' LIMIT 1;
  IF sale2_id IS NULL THEN
    INSERT INTO public.sales (business_id, business_unit_id, user_patient_id, total_amount, discount_amount, final_amount, status, notes, created_at)
    VALUES (bid, buid, patient2_user_id, 0.00, 0.00, 0.00, 'paid', 'Venda sessão avulsa corporais', NOW())
    RETURNING sale_id INTO sale2_id;
  END IF;

  IF sale2_id IS NOT NULL THEN
    IF NOT EXISTS (SELECT 1 FROM public.sale_items WHERE sale_id = sale2_id AND service_id = service_corporal_id) THEN
      SELECT price INTO package_item_price FROM public.services WHERE service_id = service_corporal_id LIMIT 1;
      INSERT INTO public.sale_items (business_id, business_unit_id, sale_id, service_id, quantity, unit_price, total_price, created_at)
      VALUES (bid, buid, sale2_id, service_corporal_id, 1, COALESCE(package_item_price, 220.00), COALESCE(package_item_price, 220.00), NOW());
    END IF;

    -- Atualizar total_amount e final_amount da venda com a soma dos itens e desconto
    UPDATE public.sales
    SET total_amount = (
      SELECT COALESCE(SUM(total_price), 0)
      FROM public.sale_items
      WHERE sale_id = sale2_id
    ),
    final_amount = (
      SELECT COALESCE(SUM(total_price), 0)
      FROM public.sale_items
      WHERE sale_id = sale2_id
    ) - COALESCE(discount_amount, 0),
    updated_at = NOW()
    WHERE sale_id = sale2_id;

    IF NOT EXISTS (SELECT 1 FROM public.transactions WHERE sale_id = sale2_id) THEN
      INSERT INTO public.transactions (business_id, business_unit_id, sale_id, amount, payment_method, status, transaction_date, external_payment_id, created_at)
      SELECT bid, buid, sale2_id, final_amount, 'pix', 'paid', NOW(), 'PAY-DEMO-002', NOW()
      FROM public.sales
      WHERE sale_id = sale2_id;
    END IF;
  END IF;

  DECLARE
    appointment1_start timestamp;
    appointment1_end timestamp;
    appointment2_start timestamp;
    appointment2_end timestamp;
    target_day date;
    schedule_day int;
    schedule_start_time time;
    schedule_end_time time;
    unit_opening_time time;
    unit_closing_time time;
    unit_is_closed boolean;
    allowed_start_time time;
    allowed_end_time time;
    attempt_counter int;
    schedule_found boolean;
    appointment_conflict int;
    override_conflict int;
  BEGIN
    target_day := CASE WHEN CURRENT_TIME < TIME '13:00:00' THEN CURRENT_DATE ELSE (CURRENT_DATE + INTERVAL '1 day')::date END;
    attempt_counter := 0;
    schedule_found := false;
    LOOP
      attempt_counter := attempt_counter + 1;
      schedule_day := EXTRACT(DOW FROM target_day)::int;
      SELECT ps.start_time, ps.end_time
      INTO schedule_start_time, schedule_end_time
      FROM public.professional_schedules ps
      WHERE ps.business_id = bid
        AND ps.business_unit_id = buid
        AND ps.user_id = professional_user_id
        AND ps.day_of_week = schedule_day
      ORDER BY ps.start_time
      LIMIT 1;
      IF schedule_start_time IS NULL OR schedule_end_time IS NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      SELECT opening_time, closing_time, is_closed
      INTO unit_opening_time, unit_closing_time, unit_is_closed
      FROM public.business_unit_hours
      WHERE business_unit_id = buid
        AND day_of_week = schedule_day
      LIMIT 1;
      IF NOT FOUND OR unit_is_closed OR unit_opening_time IS NULL OR unit_closing_time IS NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      allowed_start_time := GREATEST(schedule_start_time, unit_opening_time);
      allowed_end_time := LEAST(schedule_end_time, unit_closing_time);
      IF allowed_start_time >= allowed_end_time THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      appointment1_start := target_day::timestamp + allowed_start_time;
      appointment1_end := appointment1_start + INTERVAL '1 hour';
      IF appointment1_end > (target_day::timestamp + allowed_end_time) THEN
        appointment1_start := (target_day::timestamp + allowed_end_time) - INTERVAL '1 hour';
        appointment1_end := appointment1_start + INTERVAL '1 hour';
      END IF;
      SELECT 1 INTO override_conflict
      FROM public.schedule_overrides
      WHERE business_id = bid
        AND business_unit_id = buid
        AND user_professional_id = professional_user_id
        AND start_time < appointment1_end
        AND end_time > appointment1_start
      LIMIT 1;
      IF override_conflict IS NOT NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      SELECT 1 INTO appointment_conflict
      FROM public.appointments
      WHERE business_id = bid
        AND business_unit_id = buid
        AND user_professional_id = professional_user_id
        AND start_time < appointment1_end
        AND end_time > appointment1_start
      LIMIT 1;
      IF appointment_conflict IS NOT NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      schedule_found := true;
      EXIT;
    END LOOP;
    IF schedule_found THEN
      SELECT appointment_id INTO appointment1_id FROM public.appointments
      WHERE business_id = bid AND start_time = appointment1_start LIMIT 1;
      IF appointment1_id IS NULL THEN
        INSERT INTO public.appointments (user_patient_id, business_id, business_unit_id, user_professional_id, service_id, sale_item_id, start_time, end_time, status, source, notes_public, created_at)
        VALUES (patient_user_id, bid, buid, professional_user_id, service_facial_id, sale_item1_id, appointment1_start, appointment1_end, 'completed', 'internal', 'Sessão concluída sem intercorrências.', NOW())
        RETURNING appointment_id INTO appointment1_id;
      END IF;
    END IF;

    target_day := CASE WHEN CURRENT_TIME < TIME '15:30:00' THEN (CURRENT_DATE + INTERVAL '1 day')::date ELSE (CURRENT_DATE + INTERVAL '2 days')::date END;
    attempt_counter := 0;
    schedule_found := false;
    LOOP
      attempt_counter := attempt_counter + 1;
      schedule_day := EXTRACT(DOW FROM target_day)::int;
      SELECT ps.start_time, ps.end_time
      INTO schedule_start_time, schedule_end_time
      FROM public.professional_schedules ps
      WHERE ps.business_id = bid
        AND ps.business_unit_id = buid
        AND ps.user_id = professional_user_id
        AND ps.day_of_week = schedule_day
      ORDER BY ps.start_time
      LIMIT 1;
      IF schedule_start_time IS NULL OR schedule_end_time IS NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      SELECT opening_time, closing_time, is_closed
      INTO unit_opening_time, unit_closing_time, unit_is_closed
      FROM public.business_unit_hours
      WHERE business_unit_id = buid
        AND day_of_week = schedule_day
      LIMIT 1;
      IF NOT FOUND OR unit_is_closed OR unit_opening_time IS NULL OR unit_closing_time IS NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      allowed_start_time := GREATEST(schedule_start_time, unit_opening_time);
      allowed_end_time := LEAST(schedule_end_time, unit_closing_time);
      IF allowed_start_time >= allowed_end_time THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      appointment2_start := target_day::timestamp + allowed_start_time;
      appointment2_end := appointment2_start + INTERVAL '1 hour 15 minutes';
      IF appointment2_end > (target_day::timestamp + allowed_end_time) THEN
        appointment2_start := (target_day::timestamp + allowed_end_time) - INTERVAL '1 hour 15 minutes';
        appointment2_end := appointment2_start + INTERVAL '1 hour 15 minutes';
      END IF;
      SELECT 1 INTO override_conflict
      FROM public.schedule_overrides
      WHERE business_id = bid
        AND business_unit_id = buid
        AND user_professional_id = professional_user_id
        AND start_time < appointment2_end
        AND end_time > appointment2_start
      LIMIT 1;
      IF override_conflict IS NOT NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      SELECT 1 INTO appointment_conflict
      FROM public.appointments
      WHERE business_id = bid
        AND business_unit_id = buid
        AND user_professional_id = professional_user_id
        AND start_time < appointment2_end
        AND end_time > appointment2_start
      LIMIT 1;
      IF appointment_conflict IS NOT NULL THEN
        IF attempt_counter >= 7 THEN EXIT; END IF;
        target_day := (target_day + INTERVAL '1 day')::date;
        CONTINUE;
      END IF;
      schedule_found := true;
      EXIT;
    END LOOP;
    IF schedule_found THEN
      SELECT appointment_id INTO appointment2_id FROM public.appointments
      WHERE business_id = bid AND start_time = appointment2_start LIMIT 1;
      IF appointment2_id IS NULL THEN
        INSERT INTO public.appointments (user_patient_id, business_id, business_unit_id, user_professional_id, service_id, start_time, end_time, status, source, notes_public, created_at)
        VALUES (patient2_user_id, bid, buid, professional_user_id, service_corporal_id, appointment2_start, appointment2_end, 'confirmed', 'online', 'Paciente solicitou alongamento extra.', NOW())
        RETURNING appointment_id INTO appointment2_id;
      END IF;
    END IF;
  END;

  IF appointment1_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.patient_feedbacks WHERE appointment_id = appointment1_id) THEN
    INSERT INTO public.patient_feedbacks (business_id, business_unit_id, appointment_id, user_patient_id, rating, comment, created_at)
    VALUES (bid, buid, appointment1_id, patient_user_id, 5, 'Excelente atendimento e resultado visível.', NOW())
    RETURNING patient_feedback_id INTO feedback1_id;
  END IF;

  IF appointment2_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.patient_feedbacks WHERE appointment_id = appointment2_id) THEN
    INSERT INTO public.patient_feedbacks (business_id, business_unit_id, appointment_id, user_patient_id, rating, comment, created_at)
    VALUES (bid, buid, appointment2_id, patient2_user_id, 4, 'Procedimento muito bom, gostaria de ter música ambiente.', NOW());
  END IF;

  -- Anamnese básica para relatórios
  SELECT anamnesis_question_id INTO question_skin_id FROM public.anamnesis_questions
  WHERE created_by_business_id = bid AND created_by_business_unit_id = buid
    AND question_text = 'Como você descreveria o seu tipo de pele?'
  LIMIT 1;
  IF question_skin_id IS NULL THEN
    INSERT INTO public.anamnesis_questions (
      created_by_business_id,
      created_by_business_unit_id,
      question_text,
      question_type,
      options,
      display_order,
      is_required,
      is_active,
      created_at
    )
    VALUES (bid, buid, 'Como você descreveria o seu tipo de pele?', 'single_choice', '["Seca","Oleosa","Mista","Normal"]'::json, 1, true, true, NOW())
    RETURNING anamnesis_question_id INTO question_skin_id;
  END IF;

  SELECT anamnesis_question_id INTO question_health_id FROM public.anamnesis_questions
  WHERE created_by_business_id = bid AND created_by_business_unit_id = buid
    AND question_text = 'Possui alguma alergia conhecida?' LIMIT 1;
  IF question_health_id IS NULL THEN
    INSERT INTO public.anamnesis_questions (
      created_by_business_id,
      created_by_business_unit_id,
      question_text,
      question_type,
      options,
      display_order,
      is_required,
      is_active,
      created_at
    )
    VALUES (bid, buid, 'Possui alguma alergia conhecida?', 'boolean', NULL::json, 2, false, true, NOW())
    RETURNING anamnesis_question_id INTO question_health_id;
  END IF;

  IF question_skin_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.anamnesis_answers WHERE user_patient_id = patient_user_id AND anamnesis_question_id = question_skin_id
  ) THEN
    INSERT INTO public.anamnesis_answers (business_id, user_patient_id, anamnesis_question_id, answer_value, created_at)
    VALUES (bid, patient_user_id, question_skin_id, 'Mista', NOW());
  END IF;

  IF question_health_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.anamnesis_answers WHERE user_patient_id = patient_user_id AND anamnesis_question_id = question_health_id
  ) THEN
    INSERT INTO public.anamnesis_answers (business_id, user_patient_id, anamnesis_question_id, answer_value, created_at)
    VALUES (bid, patient_user_id, question_health_id, 'não', NOW());
  END IF;

  IF question_skin_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.anamnesis_answers WHERE user_patient_id = patient2_user_id AND anamnesis_question_id = question_skin_id
  ) THEN
    INSERT INTO public.anamnesis_answers (business_id, user_patient_id, anamnesis_question_id, answer_value, created_at)
    VALUES (bid, patient2_user_id, question_skin_id, 'Seca', NOW());
  END IF;

  -- Profissionais adicionais
  DECLARE
    new_professional RECORD;
    professional_counter int := 0;
    professional_cpf text;
    professional_birth_date date;
  BEGIN
    FOR new_professional IN
      SELECT *
      FROM (
        VALUES
          ('Dra. Alice Marins', 'demo-pro-01@demo.clinic', '(31) 90000-3001', 'Dermatologista especializada em rejuvenescimento facial e tratamentos combinados.', 'Dermatologista', 'CRM-20001'),
          ('Dr. Henrique Prado', 'demo-pro-02@demo.clinic', '(31) 90000-3002', 'Fisioterapeuta com foco em reabilitação pós-operatória e fortalecimento muscular.', 'Fisioterapeuta', 'CREFITO-50021'),
          ('Dra. Manuela Rocha', 'demo-pro-03@demo.clinic', '(31) 90000-3003', 'Podóloga com ênfase em cuidados preventivos e tratamentos avançados.', 'Podóloga', 'CRPOD-11888'),
          ('Dr. Caio Menezes', 'demo-pro-04@demo.clinic', '(31) 90000-3004', 'Especialista em laserterapia estética e fotobiomodulação.', 'Especialista em Laser', 'CRL-43122'),
          ('Dra. Elisa Andrade', 'demo-pro-05@demo.clinic', '(31) 90000-3005', 'Esteticista com foco em protocolos corporais de alta performance.', 'Esteticista Corporal', 'CRBM-34721'),
          ('Dr. Felipe Ramos', 'demo-pro-06@demo.clinic', '(31) 90000-3006', 'Quiroprata e massoterapeuta com abordagens integrativas.', 'Quiroprata', 'CRQ-90211'),
          ('Dra. Brenda Lacerda', 'demo.pro.01@demo.com', '(31) 91000-3101', 'Dermatologista clínica com foco em protocolos anti-idade personalizados.', 'Dermatologista', 'CRM-31001'),
          ('Dr. Otávio Nunes', 'demo.pro.02@demo.com', '(31) 91000-3102', 'Fisioterapeuta esportivo com experiência em reabilitação funcional.', 'Fisioterapeuta', 'CREFITO-51022'),
          ('Dra. Renata Paulista', 'demo.pro.03@demo.com', '(31) 91000-3103', 'Podóloga especializada em procedimentos minimamente invasivos.', 'Podóloga', 'CRPOD-12889'),
          ('Dr. Thiago Peçanha', 'demo.pro.04@demo.com', '(31) 91000-3104', 'Especialista em laser para tratamentos corporais e faciais.', 'Especialista em Laser', 'CRL-44123'),
          ('Dra. Bianca Avelar', 'demo.pro.05@demo.com', '(31) 91000-3105', 'Esteticista corporal com foco em protocolos de alta performance.', 'Esteticista Corporal', 'CRBM-35722'),
          ('Dr. Heitor Diniz', 'demo.pro.06@demo.com', '(31) 91000-3106', 'Quiroprata e terapeuta manual com abordagem integrativa.', 'Quiroprata', 'CRQ-91212')
      ) AS new_professionals(full_name, email, phone, bio, specialization, license_number)
    LOOP
      professional_counter := professional_counter + 1;
      professional_cpf := LPAD((600 + professional_counter)::text, 9, '0') || '-' || LPAD((professional_counter % 100)::text, 2, '0');
      professional_birth_date := DATE '1980-01-01' + (professional_counter || ' days')::interval;
      
      SELECT user_id INTO professional_user_id FROM public.users WHERE email = new_professional.email LIMIT 1;

      IF professional_user_id IS NULL THEN
        INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
        VALUES (
          new_professional.full_name, 
          new_professional.email, 
          new_professional.phone,
          professional_cpf,
          professional_birth_date,
          NOW(),
          true, 
          NOW()
        )
        RETURNING user_id INTO professional_user_id;
      ELSE
        UPDATE public.users
        SET cpf = COALESCE(cpf, professional_cpf),
            birth_date = COALESCE(birth_date, professional_birth_date),
            email_verified_at = COALESCE(email_verified_at, NOW()),
            updated_at = NOW()
        WHERE user_id = professional_user_id
          AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
      END IF;

      INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
      VALUES (professional_user_id, bid, buid, role_professional_id, 'active', NOW())
      ON CONFLICT (user_id, business_id) DO NOTHING;

      IF NOT EXISTS (SELECT 1 FROM public.user_professionals WHERE user_id = professional_user_id) THEN
        INSERT INTO public.user_professionals (user_id, bio, specialization, license_number, created_at)
        VALUES (professional_user_id, new_professional.bio, new_professional.specialization, new_professional.license_number, NOW());
      ELSE
        UPDATE public.user_professionals
        SET bio = new_professional.bio,
            specialization = new_professional.specialization,
            license_number = new_professional.license_number,
            updated_at = NOW()
        WHERE user_id = professional_user_id;
      END IF;
  END LOOP;
  END;

  UPDATE public.professional_schedules
  SET end_time = LEAST('20:00'::time, GREATEST(end_time, '19:30'::time))
  WHERE business_id = bid
    AND business_unit_id = buid
    AND period_type = 'afternoon';

  -- Usuários de suporte adicionais
  DECLARE
    support_user RECORD;
    role_finance_id int;
    role_adminsaas_id int;
    support_membership_role int;
    default_password text := 'Demo@123';
    support_counter int := 0;
    support_cpf text;
    support_birth_date date;
  BEGIN
    SELECT role_id INTO role_finance_id FROM public.roles WHERE slug = 'financeiro' LIMIT 1;
    SELECT role_id INTO role_adminsaas_id FROM public.roles WHERE slug = 'admin-saas' LIMIT 1;

    FOR support_user IN
      SELECT *
      FROM (
        VALUES
          ('Demo Finance', 'demo-finance@demo.clinic', '(31) 98888-7000', role_finance_id),
          ('Demo Coordinator', 'demo-coordinator@demo.clinic', '(31) 98888-7100', role_adminsaas_id),
          ('Demo Admin SaaS', 'demo.adminsaas@demo.com', '(31) 98888-7200', role_adminsaas_id),
          ('Demo Admin', 'demo.admin@demo.com', '(31) 98888-7300', role_admin_id),
          ('Demo Secretary', 'demo.secretaria@demo.com', '(31) 98888-7400', role_reception_id),
          ('Demo Financeiro', 'demo.financeiro@demo.com', '(31) 98888-7500', role_finance_id)
      ) AS support_users(full_name, email, phone, default_role)
    LOOP
      support_counter := support_counter + 1;
      support_cpf := LPAD((700 + support_counter)::text, 9, '0') || '-' || LPAD((support_counter % 100)::text, 2, '0');
      support_birth_date := DATE '1985-01-01' + (support_counter || ' days')::interval;
      support_membership_role := COALESCE(support_user.default_role, role_admin_id);
      SELECT user_id INTO professional_user_id FROM public.users WHERE email = support_user.email LIMIT 1;

      IF professional_user_id IS NULL THEN
        INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
        VALUES (support_user.full_name, support_user.email, support_user.phone, support_cpf, support_birth_date, NOW(), true, NOW())
        RETURNING user_id INTO professional_user_id;
      ELSE
        UPDATE public.users
        SET cpf = COALESCE(cpf, support_cpf),
            birth_date = COALESCE(birth_date, support_birth_date),
            email_verified_at = COALESCE(email_verified_at, NOW()),
            updated_at = NOW()
        WHERE user_id = professional_user_id
          AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
      END IF;

      INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
      VALUES (professional_user_id, bid, buid, support_membership_role, 'active', NOW())
      ON CONFLICT (user_id, business_id) DO NOTHING;
    END LOOP;
  END;

  -- Pacientes adicionais
  DECLARE
    new_patient RECORD;
    patient_counter int := 0;
    patient_cpf text;
    patient_birth_date date;
    patient_address_street text;
    patient_address_number text;
    patient_address_complement text;
    patient_address_neighborhood text;
    patient_address_city text := 'Belo Horizonte';
    patient_address_state text := 'MG';
    patient_address_zip_code text;
    patient_notes_private text;
    patient_notes_public text;
    address_variations text[] := ARRAY['Rua das Flores', 'Avenida Paulista', 'Rua da Paz', 'Avenida Brasil', 'Rua Central', 'Avenida Atlântica', 'Rua do Comércio', 'Avenida Principal'];
    neighborhood_variations text[] := ARRAY['Centro', 'Savassi', 'Funcionários', 'Lourdes', 'Santo Antônio', 'Barro Preto', 'Floresta', 'Santa Efigênia'];
  BEGIN
    FOR new_patient IN
      SELECT *
      FROM (
        VALUES
          ('Paciente Demo 3', 'demo-patient-03@demo.clinic', '(31) 95555-5003', 'events', 'Mariana Costa', '(31) 98111-1103'),
          ('Paciente Demo 4', 'demo-patient-04@demo.clinic', '(31) 95555-5004', 'indication', 'Paulo Nogueira', '(31) 98111-1104'),
          ('Paciente Demo 5', 'demo-patient-05@demo.clinic', '(31) 95555-5005', 'instagram', 'Fernanda Brito', '(31) 98111-1105'),
          ('Paciente Demo 6', 'demo-patient-06@demo.clinic', '(31) 95555-5006', 'whatsapp', 'Gabriel Duarte', '(31) 98111-1106'),
          ('Paciente Demo 7', 'demo-patient-07@demo.clinic', '(31) 95555-5007', 'facebook', 'Tatiane Souza', '(31) 98111-1107'),
          ('Paciente Demo 8', 'demo-patient-08@demo.clinic', '(31) 95555-5008', 'events', 'Carla Menezes', '(31) 98111-1108'),
          ('Paciente Demo 9', 'demo-patient-09@demo.clinic', '(31) 95555-5009', 'indication', 'Eduardo Braga', '(31) 98111-1109'),
          ('Paciente Demo 10', 'demo-patient-10@demo.clinic', '(31) 95555-5010', 'partnerships', 'Juliana Prado', '(31) 98111-1110'),
          ('Paciente Demo 11', 'demo-patient-11@demo.clinic', '(31) 95555-5011', 'google_ads', 'André Aguiar', '(31) 98111-1111'),
          ('Paciente Demo 12', 'demo-patient-12@demo.clinic', '(31) 95555-5012', 'instagram', 'Larissa Fialho', '(31) 98111-1112'),
          ('Paciente Demo 13', 'demo-patient-13@demo.clinic', '(31) 95555-5013', 'events', 'Otávio Ribeiro', '(31) 98111-1113'),
          ('Paciente Demo 14', 'demo-patient-14@demo.clinic', '(31) 95555-5014', 'facebook', 'Helena Martins', '(31) 98111-1114'),
          ('Paciente Demo 15', 'demo-patient-15@demo.clinic', '(31) 95555-5015', 'whatsapp', 'Igor Sena', '(31) 98111-1115'),
          ('Paciente Demo 16', 'demo-patient-16@demo.clinic', '(31) 95555-5016', 'google_ads', 'Patrícia Lemos', '(31) 98111-1116'),
          ('Paciente Demo 17', 'demo-patient-17@demo.clinic', '(31) 95555-5017', 'indication', 'Maurício Rocha', '(31) 98111-1117'),
          ('Paciente Demo 18', 'demo-patient-18@demo.clinic', '(31) 95555-5018', 'events', 'Camila Diniz', '(31) 98111-1118'),
          ('Paciente Demo 19', 'demo-patient-19@demo.clinic', '(31) 95555-5019', 'instagram', 'Renata Campos', '(31) 98111-1119'),
          ('Paciente Demo 20', 'demo-patient-20@demo.clinic', '(31) 95555-5020', 'facebook', 'Heloísa Cardoso', '(31) 98111-1120'),
          ('Paciente Demo 21', 'demo-patient-21@demo.clinic', '(31) 95555-5021', 'partnerships', 'Diego Freitas', '(31) 98111-1121'),
          ('Paciente Demo 22', 'demo-patient-22@demo.clinic', '(31) 95555-5022', 'whatsapp', 'Joice Neves', '(31) 98111-1122'),
          ('Paciente Demo 23', 'demo.patient.23@demo.com', '(31) 96555-5023', 'instagram', 'Camila Cunha', '(31) 98222-1203'),
          ('Paciente Demo 24', 'demo.patient.24@demo.com', '(31) 96555-5024', 'events', 'Renato Prado', '(31) 98222-1204'),
          ('Paciente Demo 25', 'demo.patient.25@demo.com', '(31) 96555-5025', 'google_ads', 'Lívia Martins', '(31) 98222-1205'),
          ('Paciente Demo 26', 'demo.patient.26@demo.com', '(31) 96555-5026', 'partnerships', 'Helena Vasconcelos', '(31) 98222-1206'),
          ('Paciente Demo 27', 'demo.patient.27@demo.com', '(31) 96555-5027', 'indication', 'Fábio Peixoto', '(31) 98222-1207'),
          ('Paciente Demo 28', 'demo.patient.28@demo.com', '(31) 96555-5028', 'whatsapp', 'Soraia Campos', '(31) 98222-1208'),
          ('Paciente Demo 29', 'demo.patient.29@demo.com', '(31) 96555-5029', 'facebook', 'Bruno Matos', '(31) 98222-1209'),
          ('Paciente Demo 30', 'demo.patient.30@demo.com', '(31) 96555-5030', 'instagram', 'Patrícia Antunes', '(31) 98222-1210'),
          ('Paciente Demo 31', 'demo.patient.31@demo.com', '(31) 96555-5031', 'events', 'Marta Silveira', '(31) 98222-1211'),
          ('Paciente Demo 32', 'demo.patient.32@demo.com', '(31) 96555-5032', 'google_ads', 'Fernando Coelho', '(31) 98222-1212'),
          ('Paciente Demo 33', 'demo.patient.33@demo.com', '(31) 96555-5033', 'partnerships', 'Juliano Araújo', '(31) 98222-1213'),
          ('Paciente Demo 34', 'demo.patient.34@demo.com', '(31) 96555-5034', 'indication', 'Adriana Faria', '(31) 98222-1214'),
          ('Paciente Demo 35', 'demo.patient.35@demo.com', '(31) 96555-5035', 'whatsapp', 'Rita Teixeira', '(31) 98222-1215'),
          ('Paciente Demo 36', 'demo.patient.36@demo.com', '(31) 96555-5036', 'facebook', 'Nilton Barros', '(31) 98222-1216'),
          ('Paciente Demo 37', 'demo.patient.37@demo.com', '(31) 96555-5037', 'instagram', 'Daniela Souto', '(31) 98222-1217'),
          ('Paciente Demo 38', 'demo.patient.38@demo.com', '(31) 96555-5038', 'events', 'Kelly Castro', '(31) 98222-1218'),
          ('Paciente Demo 39', 'demo.patient.39@demo.com', '(31) 96555-5039', 'google_ads', 'Ícaro Monteiro', '(31) 98222-1219'),
          ('Paciente Demo 40', 'demo.patient.40@demo.com', '(31) 96555-5040', 'partnerships', 'Roberta Pires', '(31) 98222-1220'),
          ('Paciente Demo 41', 'demo.patient.41@demo.com', '(31) 96555-5041', 'indication', 'Caio Lima', '(31) 98222-1221')
      ) AS new_patients(full_name, email, phone, origin, emergency_contact_name, emergency_contact_phone)
    LOOP
      patient_counter := patient_counter + 1;
      patient_cpf := LPAD((800 + patient_counter)::text, 9, '0') || '-' || LPAD((patient_counter % 100)::text, 2, '0');
      patient_birth_date := DATE '1990-01-01' + (patient_counter || ' days')::interval;
      patient_address_street := address_variations[(patient_counter % array_length(address_variations, 1)) + 1];
      patient_address_number := (100 + (patient_counter % 900))::text;
      patient_address_complement := CASE 
        WHEN patient_counter % 3 = 0 THEN 'Apto ' || (patient_counter % 200)::text
        WHEN patient_counter % 3 = 1 THEN 'Casa ' || (patient_counter % 50)::text
        ELSE NULL
      END;
      patient_address_neighborhood := neighborhood_variations[(patient_counter % array_length(neighborhood_variations, 1)) + 1];
      patient_address_zip_code := '30130-' || LPAD((patient_counter % 1000)::text, 3, '0');
      patient_notes_private := CASE 
        WHEN patient_counter % 4 = 0 THEN 'Paciente possui histórico de alergias. Cuidado com produtos específicos.'
        WHEN patient_counter % 4 = 1 THEN 'Paciente novo, primeira consulta. Sem histórico conhecido.'
        WHEN patient_counter % 4 = 2 THEN 'Paciente retornando após período de ausência. Verificar evolução.'
        ELSE 'Paciente frequente. Sem observações especiais.'
      END;
      patient_notes_public := CASE 
        WHEN patient_counter % 4 = 0 THEN 'Paciente muito satisfeita com os resultados anteriores. Sempre pontual.'
        WHEN patient_counter % 4 = 1 THEN 'Paciente chegou por indicação. Interessado em tratamentos faciais.'
        WHEN patient_counter % 4 = 2 THEN 'Paciente prefere horários da manhã. Disponibilidade limitada.'
        ELSE 'Paciente flexível com horários. Boa comunicação.'
      END;
      
      SELECT user_id INTO patient_user_id FROM public.users WHERE email = new_patient.email LIMIT 1;

      IF patient_user_id IS NULL THEN
        INSERT INTO public.users (full_name, email, phone, cpf, birth_date, email_verified_at, is_active, created_at)
        VALUES (new_patient.full_name, new_patient.email, new_patient.phone, patient_cpf, patient_birth_date, NOW(), true, NOW())
        RETURNING user_id INTO patient_user_id;
      ELSE
        UPDATE public.users
        SET cpf = COALESCE(cpf, patient_cpf),
            birth_date = COALESCE(birth_date, patient_birth_date),
            email_verified_at = COALESCE(email_verified_at, NOW()),
            updated_at = NOW()
        WHERE user_id = patient_user_id
          AND (cpf IS NULL OR birth_date IS NULL OR email_verified_at IS NULL);
      END IF;

      INSERT INTO public.memberships (user_id, business_id, business_unit_id, role_id, status, created_at)
      VALUES (patient_user_id, bid, buid, role_patient_id, 'active', NOW())
      ON CONFLICT (user_id, business_id) DO NOTHING;

      IF NOT EXISTS (SELECT 1 FROM public.user_patients WHERE user_id = patient_user_id) THEN
        INSERT INTO public.user_patients (
          user_id, emergency_contact_name, emergency_contact_phone, origin,
          notes_private, notes_public,
          address_street, address_number, address_complement, address_neighborhood, address_city, address_state, address_zip_code,
          created_at
        )
        VALUES (
          patient_user_id, new_patient.emergency_contact_name, new_patient.emergency_contact_phone, new_patient.origin,
          patient_notes_private, patient_notes_public,
          patient_address_street, patient_address_number, patient_address_complement, patient_address_neighborhood, patient_address_city, patient_address_state, patient_address_zip_code,
          NOW()
        );
      ELSE
        UPDATE public.user_patients
        SET emergency_contact_name = new_patient.emergency_contact_name,
            emergency_contact_phone = new_patient.emergency_contact_phone,
            origin = new_patient.origin,
            notes_private = COALESCE(notes_private, patient_notes_private),
            notes_public = COALESCE(notes_public, patient_notes_public),
            address_street = COALESCE(address_street, patient_address_street),
            address_number = COALESCE(address_number, patient_address_number),
            address_complement = COALESCE(address_complement, patient_address_complement),
            address_neighborhood = COALESCE(address_neighborhood, patient_address_neighborhood),
            address_city = COALESCE(address_city, patient_address_city),
            address_state = COALESCE(address_state, patient_address_state),
            address_zip_code = COALESCE(address_zip_code, patient_address_zip_code),
            updated_at = NOW()
        WHERE user_id = patient_user_id;
      END IF;
    END LOOP;
  END;

  -- Categorias adicionais
  DECLARE
    category_entry RECORD;
    category_id_value int;
  BEGIN
    FOR category_entry IN
      SELECT *
      FROM (
        VALUES
          ('Rejuvenescimento Facial'),
          ('Corporal Avançado'),
          ('Relaxamento Premium'),
          ('Podologia Integrada'),
          ('Laser Terapêutico'),
          ('Fisioterapia Funcional'),
          ('Estética Avançada'),
          ('Bem-estar Corporativo'),
          ('Dermatologia Clínica'),
          ('Reabilitação Esportiva'),
          ('Estética Masculina'),
          ('Terapias Integrativas'),
          ('Nutrição Funcional'),
          ('Cuidados Pré e Pós-operatórios')
      ) AS categories(name)
    LOOP
      PERFORM 1 FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = category_entry.name;
      IF NOT FOUND THEN
        INSERT INTO public.service_categories (business_id, business_unit_id, name, is_active, created_at)
        VALUES (bid, buid, category_entry.name, true, NOW());
      END IF;
    END LOOP;
  END;

  -- Procedimentos adicionais
  DECLARE
    service_entry RECORD;
    service_category_id int;
    service_exists_id int;
  BEGIN
    FOR service_entry IN
      SELECT *
      FROM (
        VALUES
          ('Rejuvenescimento Facial', 'Peeling de Diamante', 'Protocolo com microdermoabrasão e hidratação intensiva.', 50, 240.00, 1, 1),
          ('Rejuvenescimento Facial', 'Bioestimulação de Colágeno', 'Sessão com bioestimuladores para firmeza cutânea.', 75, 420.00, 1, 1),
          ('Rejuvenescimento Facial', 'Microagulhamento Avançado', 'Procedimento para renovação celular guiado por profissionais.', 60, 350.00, 1, 1),
          ('Estética Avançada', 'Harmonização Facial Guiada', 'Tratamento combinado com preenchedores e bioestimuladores.', 90, 640.00, 1, 1),
          ('Estética Avançada', 'Lifting Não Cirúrgico com Fios', 'Aplicação de fios para sustentação facial imediata.', 80, 780.00, 1, 1),
          ('Corporal Avançado', 'Modeladora 360', 'Massagem modeladora intensa com foco em contorno corporal.', 70, 260.00, 1, 1),
          ('Corporal Avançado', 'Drenagem Redutora com Termoterapia', 'Tratamento combinado com manta térmica e drenagem.', 80, 310.00, 1, 1),
          ('Corporal Avançado', 'Pump Up Glúteos', 'Ativação muscular com ventosas e exercícios específicos.', 45, 280.00, 1, 1),
          ('Corporal Avançado', 'Criolipólise Localizada', 'Sessão de resfriamento controlado para redução de gordura.', 70, 520.00, 1, 1),
          ('Bem-estar Corporativo', 'Sessão de Alongamento Corporativo', 'Atendimento em grupos reduzidos focado em ergonomia.', 50, 320.00, 1, 10),
          ('Bem-estar Corporativo', 'Palestra de Saúde Postural', 'Sessão educativa com orientações personalizadas.', 60, 450.00, 1, 1),
          ('Relaxamento Premium', 'Massagem com Aromaterapia', 'Massagem relaxante com óleos essenciais personalizados.', 55, 220.00, 1, 1),
          ('Relaxamento Premium', 'Reflexologia Podal', 'Sessão de reflexologia para equilíbrio energético.', 40, 180.00, 1, 1),
          ('Relaxamento Premium', 'Massagem com Pedras Quentes', 'Massagem terapêutica com pedras aquecidas.', 65, 240.00, 1, 1),
          ('Podologia Integrada', 'Tratamento de Onicomicose', 'Tratamento completo para micose de unhas com laser.', 50, 200.00, 1, 1),
          ('Podologia Integrada', 'Desencravamento Avançado', 'Procedimento para unhas encravadas com estabilização.', 45, 170.00, 1, 1),
          ('Podologia Integrada', 'Spa dos Pés Detox', 'Sequência detox com hidratação profunda.', 60, 210.00, 1, 1),
          ('Podologia Integrada', 'Rejuvenescimento Plantar', 'Tratamento intensivo de revitalização dos pés.', 55, 240.00, 1, 1),
          ('Laser Terapêutico', 'Depilação a Laser Full Legs', 'Tratamento completo de depilação a laser para pernas.', 90, 480.00, 1, 1),
          ('Laser Terapêutico', 'Laser Rejuvenescimento Facial', 'Aplicação de laser para rejuvenescimento facial.', 50, 390.00, 1, 1),
          ('Laser Terapêutico', 'Laser Capilar', 'Aplicação para fortalecimento capilar e redução de queda.', 40, 320.00, 1, 1),
          ('Laser Terapêutico', 'Laser Corporal Localizado', 'Sessões rápidas focadas em áreas específicas.', 30, 260.00, 1, 3),
          ('Fisioterapia Funcional', 'Reabilitação Pós Operatória', 'Sessão de exercícios guiados para reabilitação cirúrgica.', 60, 220.00, 1, 1),
          ('Fisioterapia Funcional', 'Treino Funcional Personalizado', 'Plano de treino funcional individualizado.', 55, 200.00, 1, 1),
          ('Fisioterapia Funcional', 'Liberação Miofascial Avançada', 'Sequência de liberação para alívio de tensões crônicas.', 50, 210.00, 1, 1),
          ('Reabilitação Esportiva', 'Avaliação Biomecânica Completa', 'Mapeamento de movimentos para alta performance.', 70, 430.00, 1, 1),
          ('Reabilitação Esportiva', 'Treino de Força Funcional', 'Sessões progressivas com foco em performance esportiva.', 60, 280.00, 1, 1),
          ('Dermatologia Clínica', 'Consulta Dermatológica Avançada', 'Avaliação completa com dermatoscopia digital.', 50, 320.00, 1, 1),
          ('Dermatologia Clínica', 'Remoção de Lesões Benignas', 'Procedimento minimamente invasivo guiado a laser.', 45, 360.00, 1, 1),
          ('Estética Masculina', 'Cuidado Facial Masculino Premium', 'Limpeza profunda e protocolo anti-oleosidade.', 55, 260.00, 1, 1),
          ('Estética Masculina', 'Barba Terapêutica Revitalizante', 'Tratamento quente e frio com hidratação intensa.', 40, 180.00, 1, 1),
          ('Terapias Integrativas', 'Auriculoterapia Relaxante', 'Aplicação de pontos auriculares para equilíbrio emocional.', 35, 160.00, 1, 1),
          ('Terapias Integrativas', 'Ventosa Terapia Desintoxicante', 'Sessão de ventosaterapia para desintoxicação.', 45, 200.00, 1, 1),
          ('Nutrição Funcional', 'Avaliação Nutricional Funcional', 'Consulta com plano alimentar personalizado.', 60, 260.00, 1, 1),
          ('Nutrição Funcional', 'Acompanhamento Nutricional Mensal', 'Sessões quinzenais com ajustes contínuos.', 45, 360.00, 1, 2),
          ('Cuidados Pré e Pós-operatórios', 'Cuidados Pré-cirúrgicos Personalizados', 'Plano de preparação corporal e cutânea.', 50, 300.00, 1, 1),
          ('Cuidados Pré e Pós-operatórios', 'Pós-operatório Assistido', 'Sessão focada em drenagem e regeneração.', 60, 280.00, 1, 3)
      ) AS services(category_name, service_name, description, duration_minutes, price, min_sessions, max_sessions)
    LOOP
      SELECT service_categorie_id INTO service_category_id FROM public.service_categories WHERE business_id = bid AND business_unit_id = buid AND name = service_entry.category_name LIMIT 1;

      IF service_category_id IS NOT NULL THEN
        SELECT service_id INTO service_exists_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = service_entry.service_name LIMIT 1;
        IF service_exists_id IS NULL THEN
          INSERT INTO public.services (
            business_id,
            business_unit_id,
            service_categorie_id,
            name,
            description,
            duration_minutes,
            price,
            min_sessions,
            max_sessions,
            pre_service_recommendations,
            post_service_recommendations,
            is_active,
            created_at
          )
          VALUES (
            bid,
            buid,
            service_category_id,
            service_entry.service_name,
            service_entry.description,
            service_entry.duration_minutes,
            service_entry.price,
            service_entry.min_sessions,
            service_entry.max_sessions,
            'Siga as orientações pré-procedimento conforme indicado pelo profissional. Chegue com a pele/área limpa. Informe sobre condições médicas ou uso de medicamentos.',
            'Siga as recomendações pós-procedimento conforme orientado pelo profissional. Mantenha os cuidados indicados. Retorne para as próximas sessões conforme agendado.',
            true,
            NOW()
          )
          RETURNING service_id INTO service_exists_id;
        END IF;
      END IF;
    END LOOP;
  END;

  -- Atualizar serviços existentes que não têm recomendações
  UPDATE public.services
  SET pre_service_recommendations = 'Siga as orientações pré-procedimento conforme indicado pelo profissional. Chegue com a pele/área limpa. Informe sobre condições médicas ou uso de medicamentos.',
      post_service_recommendations = 'Siga as recomendações pós-procedimento conforme orientado pelo profissional. Mantenha os cuidados indicados. Retorne para as próximas sessões conforme agendado.',
      updated_at = NOW()
  WHERE business_id = bid
    AND business_unit_id = buid
    AND (pre_service_recommendations IS NULL OR post_service_recommendations IS NULL);

  -- Vínculo de profissionais com procedimentos
  DECLARE
    service_mapping RECORD;
    mapping_professional_id uuid;
    mapping_service_id int;
  BEGIN
    FOR service_mapping IN
      SELECT *
      FROM (
        VALUES
          ('demo-professional@demo.clinic', 'Limpeza de Pele'),
          ('demo-professional@demo.clinic', 'Drenagem Linfática'),
          ('demo-professional@demo.clinic', 'Massagem Relaxante'),
          ('demo-professional@demo.clinic', 'Consulta Preventiva de Pele'),
          ('demo-pro-01@demo.clinic', 'Peeling de Diamante'),
          ('demo-pro-01@demo.clinic', 'Bioestimulação de Colágeno'),
          ('demo-pro-01@demo.clinic', 'Laser Rejuvenescimento Facial'),
          ('demo-pro-01@demo.clinic', 'Harmonização Facial Guiada'),
          ('demo-pro-01@demo.clinic', 'Lifting Não Cirúrgico com Fios'),
          ('demo-pro-02@demo.clinic', 'Reabilitação Pós Operatória'),
          ('demo-pro-02@demo.clinic', 'Treino Funcional Personalizado'),
          ('demo-pro-02@demo.clinic', 'Liberação Miofascial Avançada'),
          ('demo-pro-02@demo.clinic', 'Avaliação Biomecânica Completa'),
          ('demo-pro-02@demo.clinic', 'Treino de Força Funcional'),
          ('demo-pro-02@demo.clinic', 'Cuidados Pré-cirúrgicos Personalizados'),
          ('demo-pro-02@demo.clinic', 'Pós-operatório Assistido'),
          ('demo-pro-03@demo.clinic', 'Tratamento de Onicomicose'),
          ('demo-pro-03@demo.clinic', 'Desencravamento Avançado'),
          ('demo-pro-03@demo.clinic', 'Spa dos Pés Detox'),
          ('demo-pro-03@demo.clinic', 'Rejuvenescimento Plantar'),
          ('demo-pro-04@demo.clinic', 'Depilação a Laser Full Legs'),
          ('demo-pro-04@demo.clinic', 'Laser Capilar'),
          ('demo-pro-04@demo.clinic', 'Laser Rejuvenescimento Facial'),
          ('demo-pro-04@demo.clinic', 'Laser Corporal Localizado'),
          ('demo-pro-04@demo.clinic', 'Consulta Dermatológica Avançada'),
          ('demo-pro-04@demo.clinic', 'Remoção de Lesões Benignas'),
          ('demo-pro-05@demo.clinic', 'Modeladora 360'),
          ('demo-pro-05@demo.clinic', 'Drenagem Redutora com Termoterapia'),
          ('demo-pro-05@demo.clinic', 'Pump Up Glúteos'),
          ('demo-pro-05@demo.clinic', 'Criolipólise Localizada'),
          ('demo-pro-06@demo.clinic', 'Massagem com Aromaterapia'),
          ('demo-pro-06@demo.clinic', 'Massagem com Pedras Quentes'),
          ('demo-pro-06@demo.clinic', 'Reflexologia Podal'),
          ('demo.pro.01@demo.com', 'Peeling de Diamante'),
          ('demo.pro.01@demo.com', 'Bioestimulação de Colágeno'),
          ('demo.pro.01@demo.com', 'Microagulhamento Avançado'),
          ('demo.pro.01@demo.com', 'Harmonização Facial Guiada'),
          ('demo.pro.01@demo.com', 'Lifting Não Cirúrgico com Fios'),
          ('demo.pro.02@demo.com', 'Reabilitação Pós Operatória'),
          ('demo.pro.02@demo.com', 'Treino Funcional Personalizado'),
          ('demo.pro.02@demo.com', 'Liberação Miofascial Avançada'),
          ('demo.pro.02@demo.com', 'Avaliação Biomecânica Completa'),
          ('demo.pro.02@demo.com', 'Treino de Força Funcional'),
          ('demo.pro.02@demo.com', 'Cuidados Pré-cirúrgicos Personalizados'),
          ('demo.pro.02@demo.com', 'Pós-operatório Assistido'),
          ('demo.pro.03@demo.com', 'Tratamento de Onicomicose'),
          ('demo.pro.03@demo.com', 'Desencravamento Avançado'),
          ('demo.pro.03@demo.com', 'Spa dos Pés Detox'),
          ('demo.pro.03@demo.com', 'Rejuvenescimento Plantar'),
          ('demo.pro.04@demo.com', 'Depilação a Laser Full Legs'),
          ('demo.pro.04@demo.com', 'Laser Rejuvenescimento Facial'),
          ('demo.pro.04@demo.com', 'Laser Capilar'),
          ('demo.pro.04@demo.com', 'Laser Corporal Localizado'),
          ('demo.pro.04@demo.com', 'Consulta Dermatológica Avançada'),
          ('demo.pro.04@demo.com', 'Remoção de Lesões Benignas'),
          ('demo.pro.05@demo.com', 'Modeladora 360'),
          ('demo.pro.05@demo.com', 'Drenagem Redutora com Termoterapia'),
          ('demo.pro.05@demo.com', 'Pump Up Glúteos'),
          ('demo.pro.05@demo.com', 'Criolipólise Localizada'),
          ('demo.pro.06@demo.com', 'Massagem com Aromaterapia'),
          ('demo.pro.06@demo.com', 'Massagem com Pedras Quentes'),
          ('demo.pro.06@demo.com', 'Reflexologia Podal'),
          ('demo.pro.06@demo.com', 'Auriculoterapia Relaxante'),
          ('demo.pro.06@demo.com', 'Ventosa Terapia Desintoxicante')
      ) AS mappings(email, service_name)
    LOOP
      SELECT user_id INTO mapping_professional_id FROM public.users WHERE email = service_mapping.email LIMIT 1;
      SELECT service_id INTO mapping_service_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = service_mapping.service_name LIMIT 1;

      IF mapping_professional_id IS NOT NULL AND mapping_service_id IS NOT NULL THEN
        IF NOT EXISTS (
          SELECT 1 FROM public.professional_services
          WHERE user_professional_id = mapping_professional_id AND service_id = mapping_service_id
        ) THEN
          INSERT INTO public.professional_services (user_professional_id, service_id, created_at)
          VALUES (mapping_professional_id, mapping_service_id, NOW());
        END IF;
      END IF;
    END LOOP;
  END;

  -- Horários dos profissionais
  DECLARE
    schedule_entry RECORD;
    schedule_professional_id int;
    schedule_user_id uuid;
  BEGIN
    FOR schedule_entry IN
      SELECT *
      FROM (
        VALUES
          ('demo-pro-01@demo.clinic', 1, 'morning', '08:00', '14:00'),
          ('demo-pro-01@demo.clinic', 4, 'afternoon', '13:00', '18:00'),
          ('demo-pro-01@demo.clinic', 6, 'morning', '09:00', '13:00'),
          ('demo-pro-02@demo.clinic', 2, 'morning', '08:00', '12:30'),
          ('demo-pro-02@demo.clinic', 5, 'afternoon', '13:00', '18:00'),
          ('demo-pro-02@demo.clinic', 6, 'morning', '08:00', '11:30'),
          ('demo-pro-03@demo.clinic', 1, 'afternoon', '12:00', '18:00'),
          ('demo-pro-03@demo.clinic', 3, 'morning', '08:00', '13:00'),
          ('demo-pro-03@demo.clinic', 5, 'morning', '09:00', '14:00'),
          ('demo-pro-04@demo.clinic', 2, 'afternoon', '13:00', '18:00'),
          ('demo-pro-04@demo.clinic', 4, 'morning', '09:00', '15:00'),
          ('demo-pro-04@demo.clinic', 6, 'morning', '09:00', '13:00'),
          ('demo-pro-05@demo.clinic', 1, 'morning', '08:30', '13:30'),
          ('demo-pro-05@demo.clinic', 3, 'afternoon', '14:00', '18:00'),
          ('demo-pro-05@demo.clinic', 5, 'morning', '09:00', '12:30'),
          ('demo-pro-06@demo.clinic', 2, 'morning', '08:00', '12:00'),
          ('demo-pro-06@demo.clinic', 4, 'afternoon', '14:00', '18:00'),
          ('demo-pro-01@demo.clinic', 3, 'afternoon', '12:00', '18:00'),
          ('demo.pro.01@demo.com', 2, 'afternoon', '13:30', '18:00'),
          ('demo.pro.01@demo.com', 5, 'morning', '08:30', '12:30'),
          ('demo.pro.02@demo.com', 1, 'morning', '08:00', '11:30'),
          ('demo.pro.02@demo.com', 3, 'afternoon', '14:00', '18:00'),
          ('demo.pro.03@demo.com', 2, 'morning', '08:00', '13:00'),
          ('demo.pro.03@demo.com', 4, 'afternoon', '13:30', '18:00'),
          ('demo.pro.04@demo.com', 1, 'afternoon', '12:30', '18:00'),
          ('demo.pro.04@demo.com', 5, 'morning', '09:00', '13:00'),
          ('demo.pro.05@demo.com', 2, 'afternoon', '14:00', '18:00'),
          ('demo.pro.05@demo.com', 6, 'morning', '09:00', '12:30'),
          ('demo.pro.06@demo.com', 3, 'morning', '08:30', '13:30'),
          ('demo.pro.06@demo.com', 4, 'afternoon', '15:00', '18:00')
      ) AS schedules(email, day_of_week, period_type, start_time, end_time)
    LOOP
      SELECT up.user_professional_id
      INTO schedule_professional_id
      FROM public.user_professionals up
      JOIN public.users u ON u.user_id = up.user_id
      WHERE u.email = schedule_entry.email
      LIMIT 1;

      IF schedule_professional_id IS NOT NULL THEN
        -- Obter user_id a partir de user_professionals
        SELECT up.user_id INTO schedule_user_id
        FROM public.user_professionals up
        WHERE up.user_professional_id = schedule_professional_id
        LIMIT 1;

        IF NOT EXISTS (
          SELECT 1
          FROM public.professional_schedules
          WHERE business_id = bid
            AND business_unit_id = buid
            AND user_professional_id = schedule_professional_id
            AND day_of_week = schedule_entry.day_of_week
            AND period_type = schedule_entry.period_type
        ) THEN
          INSERT INTO public.professional_schedules (
            business_id,
            business_unit_id,
            user_professional_id,
            user_id,
            day_of_week,
            period_type,
            start_time,
            end_time,
            created_at
          )
          VALUES (
            bid,
            buid,
            schedule_professional_id,
            schedule_user_id,
            schedule_entry.day_of_week,
            schedule_entry.period_type,
            schedule_entry.start_time::time,
            schedule_entry.end_time::time,
            NOW()
          );
        END IF;
      END IF;
    END LOOP;
  END;

  -- Exceções de agenda
  DECLARE
    override_entry RECORD;
    override_professional_id uuid;
  BEGIN
    FOR override_entry IN
      SELECT *
      FROM (
        VALUES
          ('demo-pro-01@demo.clinic', '2025-10-10 10:00:00', '2025-10-10 12:00:00', 'Participação em congresso', 'Bloqueio para participação em congresso de estética.'),
          ('demo-pro-02@demo.clinic', '2025-10-15 15:00:00', '2025-10-15 18:00:00', 'Atendimento externo', 'Sessão especial de reabilitação externa.'),
          ('demo-pro-03@demo.clinic', '2025-10-18 09:00:00', '2025-10-18 11:30:00', 'Capacitação', 'Treinamento interno de podologia.'),
          ('demo-pro-04@demo.clinic', '2025-10-22 16:00:00', '2025-10-22 19:00:00', 'Manutenção de equipamento', 'Laser em manutenção.'),
          ('demo-pro-05@demo.clinic', '2025-10-25 14:00:00', '2025-10-25 16:00:00', 'Campanha promocional', 'Atividade promocional externa.'),
          ('demo-pro-06@demo.clinic', '2025-10-28 09:30:00', '2025-10-28 11:30:00', 'Sessão corporativa', 'Atendimento corporativo em empresa parceira.'),
          ('demo.pro.01@demo.com', '2025-10-30 13:00:00', '2025-10-30 15:00:00', 'Consulta VIP externa', 'Agenda reservada para atendimento VIP.'),
          ('demo.pro.02@demo.com', '2025-11-02 09:00:00', '2025-11-02 11:00:00', 'Workshop esportivo', 'Participação em workshop com atletas.'),
          ('demo.pro.03@demo.com', '2025-11-05 10:30:00', '2025-11-05 12:30:00', 'Treinamento técnico', 'Atualização técnica em podologia avançada.'),
          ('demo.pro.04@demo.com', '2025-11-08 15:00:00', '2025-11-08 17:00:00', 'Ajuste de equipamento', 'Calibração de equipamentos de laser.'),
          ('demo.pro.05@demo.com', '2025-11-10 08:30:00', '2025-11-10 10:30:00', 'Campanha social', 'Ação social de bem-estar.'),
          ('demo.pro.06@demo.com', '2025-11-12 16:00:00', '2025-11-12 18:00:00', 'Palestra corporativa', 'Palestra sobre ergonomia e postura.')
      ) AS overrides(email, start_time, end_time, reason, notes)
    LOOP
      SELECT user_id INTO override_professional_id FROM public.users WHERE email = override_entry.email LIMIT 1;

      IF override_professional_id IS NOT NULL THEN
        IF NOT EXISTS (
          SELECT 1
          FROM public.schedule_overrides
          WHERE business_id = bid
            AND business_unit_id = buid
            AND user_professional_id = override_professional_id
            AND start_time = override_entry.start_time::timestamp
            AND end_time = override_entry.end_time::timestamp
        ) THEN
          INSERT INTO public.schedule_overrides (
            business_id,
            business_unit_id,
            user_professional_id,
            start_time,
            end_time,
            reason,
            notes,
            created_at
          )
          VALUES (
            bid,
            buid,
            override_professional_id,
            override_entry.start_time::timestamp,
            override_entry.end_time::timestamp,
            override_entry.reason,
            override_entry.notes,
            NOW()
          );
        END IF;
      END IF;
    END LOOP;
  END;

  -- Vendas, itens e transações adicionais
  DECLARE
    sale_entry RECORD;
    sale_patient_id uuid;
    sale_id_value int;
    transaction_exists int;
    sale_item_json jsonb;
    sale_item_id_value int;
    sale_service_id int;
    calculated_total_amount numeric(10,2);
    calculated_final_amount numeric(10,2);
  BEGIN
    FOR sale_entry IN
      SELECT *
      FROM (
        VALUES
          ('Venda demo facial outubro 1', 'demo-patient-03@demo.clinic', 390.00, 20.00, 370.00, 'paid', 'internal', 'PAY-DEMO-101', 'credit_card', '2025-10-04 11:00:00', '[{"service":"Peeling de Diamante","quantity":1,"unit_price":240.00},{"service":"Limpeza de Pele","quantity":1,"unit_price":150.00}]'::jsonb),
          ('Venda demo facial outubro 2', 'demo-patient-05@demo.clinic', 420.00, 0.00, 420.00, 'paid', 'online', 'PAY-DEMO-102', 'pix', '2025-10-06 14:00:00', '[{"service":"Bioestimulação de Colágeno","quantity":1,"unit_price":420.00}]'::jsonb),
          ('Venda demo facial outubro 3', 'demo-patient-07@demo.clinic', 350.00, 30.00, 320.00, 'paid', 'internal', 'PAY-DEMO-103', 'credit_card', '2025-10-09 09:30:00', '[{"service":"Microagulhamento Avançado","quantity":1,"unit_price":350.00}]'::jsonb),
          ('Venda demo corporal outubro 1', 'demo-patient-08@demo.clinic', 520.00, 40.00, 480.00, 'paid', 'online', 'PAY-DEMO-104', 'credit_card', '2025-10-10 10:15:00', '[{"service":"Modeladora 360","quantity":1,"unit_price":260.00},{"service":"Pump Up Glúteos","quantity":1,"unit_price":280.00}]'::jsonb),
          ('Venda demo corporal outubro 2', 'demo-patient-09@demo.clinic', 310.00, 0.00, 310.00, 'paid', 'internal', 'PAY-DEMO-105', 'debit_card', '2025-10-12 11:20:00', '[{"service":"Drenagem Redutora com Termoterapia","quantity":1,"unit_price":310.00}]'::jsonb),
          ('Venda demo relax outubro 1', 'demo-patient-10@demo.clinic', 400.00, 40.00, 360.00, 'paid', 'online', 'PAY-DEMO-106', 'pix', '2025-10-13 17:00:00', '[{"service":"Massagem com Pedras Quentes","quantity":1,"unit_price":240.00},{"service":"Reflexologia Podal","quantity":1,"unit_price":180.00}]'::jsonb),
          ('Venda demo relax outubro 2', 'demo-patient-11@demo.clinic', 220.00, 0.00, 220.00, 'paid', 'internal', 'PAY-DEMO-107', 'cash', '2025-10-14 16:40:00', '[{"service":"Massagem com Aromaterapia","quantity":1,"unit_price":220.00}]'::jsonb),
          ('Venda demo podologia outubro 1', 'demo-patient-12@demo.clinic', 400.00, 20.00, 380.00, 'paid', 'internal', 'PAY-DEMO-108', 'credit_card', '2025-10-16 09:45:00', '[{"service":"Tratamento de Onicomicose","quantity":1,"unit_price":200.00},{"service":"Spa dos Pés Detox","quantity":1,"unit_price":210.00}]'::jsonb),
          ('Venda demo podologia outubro 2', 'demo-patient-13@demo.clinic', 170.00, 0.00, 170.00, 'paid', 'online', 'PAY-DEMO-109', 'pix', '2025-10-17 10:30:00', '[{"service":"Desencravamento Avançado","quantity":1,"unit_price":170.00}]'::jsonb),
          ('Venda demo laser outubro 1', 'demo-patient-14@demo.clinic', 480.00, 0.00, 480.00, 'paid', 'internal', 'PAY-DEMO-110', 'credit_card', '2025-10-19 12:10:00', '[{"service":"Depilação a Laser Full Legs","quantity":1,"unit_price":480.00}]'::jsonb),
          ('Venda demo laser outubro 2', 'demo-patient-15@demo.clinic', 390.00, 20.00, 370.00, 'paid', 'online', 'PAY-DEMO-111', 'pix', '2025-10-21 15:00:00', '[{"service":"Laser Rejuvenescimento Facial","quantity":1,"unit_price":390.00}]'::jsonb),
          ('Venda demo laser outubro 3', 'demo-patient-16@demo.clinic', 320.00, 0.00, 320.00, 'paid', 'internal', 'PAY-DEMO-112', 'credit_card', '2025-10-22 18:00:00', '[{"service":"Laser Capilar","quantity":1,"unit_price":320.00}]'::jsonb),
          ('Venda demo fisio outubro 1', 'demo-patient-17@demo.clinic', 440.00, 40.00, 400.00, 'paid', 'internal', 'PAY-DEMO-113', 'credit_card', '2025-10-23 10:00:00', '[{"service":"Reabilitação Pós Operatória","quantity":2,"unit_price":220.00}]'::jsonb),
          ('Venda demo fisio outubro 2', 'demo-patient-18@demo.clinic', 400.00, 0.00, 400.00, 'paid', 'online', 'PAY-DEMO-114', 'pix', '2025-10-24 11:40:00', '[{"service":"Liberação Miofascial Avançada","quantity":1,"unit_price":210.00},{"service":"Treino Funcional Personalizado","quantity":1,"unit_price":200.00}]'::jsonb),
          ('Venda demo mix outubro 1', 'demo-patient-19@demo.clinic', 560.00, 60.00, 500.00, 'paid', 'internal', 'PAY-DEMO-115', 'credit_card', '2025-10-25 09:20:00', '[{"service":"Massagem com Aromaterapia","quantity":1,"unit_price":220.00},{"service":"Peeling de Diamante","quantity":1,"unit_price":240.00}]'::jsonb)
      ) AS sales(notes, patient_email, total_amount, discount_amount, final_amount, status, source, external_payment_id, payment_method, transaction_timestamp, items_json)
    LOOP
      SELECT user_id INTO sale_patient_id FROM public.users WHERE email = sale_entry.patient_email LIMIT 1;

      IF sale_patient_id IS NOT NULL THEN
        SELECT sale_id INTO sale_id_value FROM public.sales WHERE business_id = bid AND notes = sale_entry.notes LIMIT 1;

        IF sale_id_value IS NULL THEN
          -- Calcular total_amount a partir dos itens do JSON antes de inserir
          calculated_total_amount := 0.00;
          FOR sale_item_json IN SELECT * FROM jsonb_array_elements(sale_entry.items_json)
          LOOP
            calculated_total_amount := calculated_total_amount + ((sale_item_json->>'quantity')::numeric * (sale_item_json->>'unit_price')::numeric);
          END LOOP;
          
          calculated_final_amount := calculated_total_amount - COALESCE(sale_entry.discount_amount, 0);
          
          INSERT INTO public.sales (
            business_id,
            business_unit_id,
            user_patient_id,
            total_amount,
            discount_amount,
            final_amount,
            status,
            notes,
            created_at
          )
          VALUES (
            bid,
            buid,
            sale_patient_id,
            calculated_total_amount,
            sale_entry.discount_amount,
            calculated_final_amount,
            sale_entry.status,
            sale_entry.notes,
            sale_entry.transaction_timestamp::timestamp
          )
          RETURNING sale_id INTO sale_id_value;
        END IF;

        IF sale_id_value IS NOT NULL THEN
          FOR sale_item_json IN SELECT * FROM jsonb_array_elements(sale_entry.items_json)
          LOOP
            SELECT service_id INTO sale_service_id FROM public.services WHERE business_id = bid AND business_unit_id = buid AND name = sale_item_json->>'service' LIMIT 1;

            IF sale_service_id IS NOT NULL THEN
              IF NOT EXISTS (
                SELECT 1
                FROM public.sale_items
                WHERE sale_id = sale_id_value
                  AND service_id = sale_service_id
              ) THEN
                INSERT INTO public.sale_items (
                  business_id,
                  business_unit_id,
                  sale_id,
                  service_id,
                  quantity,
                  unit_price,
                  total_price,
                  created_at
                )
                VALUES (
                  bid,
                  buid,
                  sale_id_value,
                  sale_service_id,
                  (sale_item_json->>'quantity')::numeric,
                  (sale_item_json->>'unit_price')::numeric,
                  ((sale_item_json->>'quantity')::numeric * (sale_item_json->>'unit_price')::numeric),
                  sale_entry.transaction_timestamp::timestamp
                )
                RETURNING sale_item_id INTO sale_item_id_value;
              ELSE
                SELECT sale_item_id INTO sale_item_id_value
                FROM public.sale_items
                WHERE sale_id = sale_id_value AND service_id = sale_service_id
                LIMIT 1;
              END IF;
            END IF;
          END LOOP;
          
          -- Atualizar total_amount e final_amount da venda com a soma dos itens e desconto
          UPDATE public.sales
          SET total_amount = (
            SELECT COALESCE(SUM(total_price), 0)
            FROM public.sale_items
            WHERE sale_id = sale_id_value
          ),
          final_amount = (
            SELECT COALESCE(SUM(total_price), 0)
            FROM public.sale_items
            WHERE sale_id = sale_id_value
          ) - COALESCE(discount_amount, 0),
          updated_at = NOW()
          WHERE sale_id = sale_id_value;

          SELECT 1 INTO transaction_exists
          FROM public.transactions
          WHERE external_payment_id = sale_entry.external_payment_id
          LIMIT 1;

          IF transaction_exists IS NULL THEN
            INSERT INTO public.transactions (
              business_id,
              business_unit_id,
              sale_id,
              amount,
              payment_method,
              status,
              transaction_date,
              external_payment_id,
              created_at
            )
            SELECT 
              bid,
              buid,
              sale_id_value,
              final_amount,
              sale_entry.payment_method,
              'paid',
              sale_entry.transaction_timestamp::timestamp,
              sale_entry.external_payment_id,
              sale_entry.transaction_timestamp::timestamp
            FROM public.sales
            WHERE sale_id = sale_id_value;
          END IF;
        END IF;
      END IF;
    END LOOP;
  END;

  -- Agendamentos adicionais
  DECLARE
    professional_ids uuid[];
    patient_ids uuid[];
    appointment_statuses text[] := ARRAY['pending','confirmed','rescheduled','completed','canceled','no_show'];
    appointment_sources text[] := ARRAY['internal','online','whatsapp'];
    appointment_idx integer := 0;
    total_professionals integer;
    total_patients integer;
    appointment_day date;
    appointment_start timestamp;
    appointment_end timestamp;
    selected_professional uuid;
    selected_professional_int int;
    selected_patient uuid;
    selected_service int;
    selected_sale_item int;
    service_duration_minutes integer;
    current_status text;
    current_source text;
    feedback_comment text;
    rating_value integer;
    appointment_exists int;
    schedule_count integer;
    schedule_index integer;
    schedule_start_time time;
    schedule_end_time time;
    unit_opening_time time;
    unit_closing_time time;
    unit_is_closed boolean;
    allowed_start_time time;
    allowed_end_time time;
    slot_offset_minutes integer;
    allowed_total_minutes numeric;
    schedule_day int;
    slot_step_minutes integer;
    max_possible_slots integer;
    desired_slots integer;
    slot_position integer;
    schedule_attempts integer;
    schedule_found boolean;
    conflict_attempts integer;
    slot_found boolean;
    appointment_conflict int;
    override_conflict int;
  BEGIN
    SELECT array_agg(user_id ORDER BY email)
    INTO professional_ids
    FROM public.users
    WHERE email IN (
      'demo-professional@demo.clinic',
      'demo-pro-01@demo.clinic',
      'demo-pro-02@demo.clinic',
      'demo-pro-03@demo.clinic',
      'demo-pro-04@demo.clinic',
      'demo-pro-05@demo.clinic',
      'demo-pro-06@demo.clinic',
      'demo.pro.01@demo.com',
      'demo.pro.02@demo.com',
      'demo.pro.03@demo.com',
      'demo.pro.04@demo.com',
      'demo.pro.05@demo.com',
      'demo.pro.06@demo.com'
    );

    SELECT array_agg(user_id ORDER BY email)
    INTO patient_ids
    FROM public.users
    WHERE email LIKE 'demo-patient-%@demo.clinic'
       OR email LIKE 'demo.patient.%@demo.com';

    total_professionals := COALESCE(array_length(professional_ids, 1), 0);
    total_patients := COALESCE(array_length(patient_ids, 1), 0);

    IF total_professionals > 0 AND total_patients > 0 THEN
      FOR appointment_idx IN 0..119 LOOP
        -- Começar a partir de hoje, distribuindo 3 agendamentos por dia
        appointment_day := CURRENT_DATE + (appointment_idx / 3);

        selected_professional := professional_ids[(appointment_idx % total_professionals) + 1];
        -- Resolve o id inteiro do profissional para consultar professional_schedules
        SELECT up.user_professional_id
        INTO selected_professional_int
        FROM public.user_professionals up
        WHERE up.user_id = selected_professional
        LIMIT 1;
        selected_patient := patient_ids[(appointment_idx % total_patients) + 1];
        current_status := appointment_statuses[(appointment_idx % array_length(appointment_statuses, 1)) + 1];
        current_source := appointment_sources[(appointment_idx % array_length(appointment_sources, 1)) + 1];

        schedule_day := EXTRACT(DOW FROM appointment_day)::int;

        schedule_attempts := 0;
        schedule_found := false;

        LOOP
          schedule_attempts := schedule_attempts + 1;

          SELECT COUNT(*)
          INTO schedule_count
          FROM public.professional_schedules ps
          WHERE ps.business_id = bid
            AND ps.business_unit_id = buid
            AND ps.user_professional_id = selected_professional_int
            AND ps.day_of_week = schedule_day;

          IF schedule_count > 0 THEN
            schedule_found := true;
            EXIT;
          END IF;

          IF schedule_attempts >= total_professionals THEN
            EXIT;
          END IF;

          selected_professional := professional_ids[((appointment_idx + schedule_attempts) % total_professionals) + 1];
          -- Recalcula o id inteiro do profissional após trocar o uuid
          SELECT up.user_professional_id
          INTO selected_professional_int
          FROM public.user_professionals up
          WHERE up.user_id = selected_professional
          LIMIT 1;
        END LOOP;

        IF NOT schedule_found THEN
          CONTINUE;
        END IF;

        schedule_index := appointment_idx % schedule_count;

        SELECT ps.start_time, ps.end_time
        INTO schedule_start_time, schedule_end_time
        FROM public.professional_schedules ps
        WHERE ps.business_id = bid
          AND ps.business_unit_id = buid
          AND ps.user_professional_id = selected_professional_int
          AND ps.day_of_week = schedule_day
        ORDER BY ps.start_time
        OFFSET schedule_index LIMIT 1;

        IF schedule_start_time IS NULL OR schedule_end_time IS NULL THEN
          CONTINUE;
        END IF;

        SELECT opening_time, closing_time, is_closed
        INTO unit_opening_time, unit_closing_time, unit_is_closed
        FROM public.business_unit_hours
        WHERE business_unit_id = buid
          AND day_of_week = schedule_day
        LIMIT 1;

        IF NOT FOUND OR unit_is_closed OR unit_opening_time IS NULL OR unit_closing_time IS NULL THEN
          CONTINUE;
        END IF;

        allowed_start_time := GREATEST(schedule_start_time, unit_opening_time);
        allowed_end_time := LEAST(schedule_end_time, unit_closing_time);

        IF allowed_start_time >= allowed_end_time THEN
          CONTINUE;
        END IF;

        SELECT service_id, duration_minutes
        INTO selected_service, service_duration_minutes
        FROM public.services
        WHERE service_id IN (
          SELECT service_id
          FROM public.professional_services
          WHERE user_professional_id = selected_professional
          ORDER BY service_id
          LIMIT 1 OFFSET (appointment_idx % 3)
        )
        ORDER BY service_id
        LIMIT 1;

        IF selected_service IS NULL THEN
          SELECT service_id, duration_minutes
          INTO selected_service, service_duration_minutes
          FROM public.services
          ORDER BY service_id
          LIMIT 1;
        END IF;

        service_duration_minutes := COALESCE(service_duration_minutes, 60);

        allowed_total_minutes := EXTRACT(EPOCH FROM (allowed_end_time - allowed_start_time)) / 60.0;

        IF allowed_total_minutes IS NULL OR allowed_total_minutes <= 0 THEN
          CONTINUE;
        END IF;

        IF service_duration_minutes > allowed_total_minutes THEN
          CONTINUE;
        END IF;

        slot_step_minutes := 30;
        max_possible_slots := FLOOR((allowed_total_minutes - service_duration_minutes) / slot_step_minutes) + 1;

        IF max_possible_slots <= 0 THEN
          CONTINUE;
        END IF;

        desired_slots := LEAST(3, max_possible_slots);
        slot_position := (appointment_idx % desired_slots);
        conflict_attempts := 0;
        slot_found := false;

        WHILE conflict_attempts < max_possible_slots LOOP
          slot_offset_minutes := ((slot_position + conflict_attempts) % max_possible_slots) * slot_step_minutes;

          IF slot_offset_minutes + service_duration_minutes > allowed_total_minutes THEN
            conflict_attempts := conflict_attempts + 1;
            CONTINUE;
          END IF;

          appointment_start := (appointment_day::timestamp + allowed_start_time) + make_interval(mins => slot_offset_minutes);
        appointment_end := appointment_start + (service_duration_minutes * INTERVAL '1 minute');

          IF appointment_end > (appointment_day::timestamp + allowed_end_time) THEN
            conflict_attempts := conflict_attempts + 1;
            CONTINUE;
          END IF;

          IF appointment_end <= appointment_start THEN
            conflict_attempts := conflict_attempts + 1;
            CONTINUE;
          END IF;

          SELECT 1 INTO override_conflict
          FROM public.schedule_overrides
          WHERE business_id = bid
            AND business_unit_id = buid
            AND user_professional_id = selected_professional
            AND start_time < appointment_end
            AND end_time > appointment_start
          LIMIT 1;
          IF override_conflict IS NOT NULL THEN
            conflict_attempts := conflict_attempts + 1;
            CONTINUE;
          END IF;

          SELECT 1 INTO appointment_conflict
          FROM public.appointments
          WHERE business_id = bid
            AND business_unit_id = buid
            AND user_professional_id = selected_professional
            AND start_time < appointment_end
            AND end_time > appointment_start
          LIMIT 1;

          IF appointment_conflict IS NULL THEN
            slot_found := true;
            EXIT;
          END IF;

          conflict_attempts := conflict_attempts + 1;
        END LOOP;

        IF NOT slot_found THEN
          CONTINUE;
        END IF;

        SELECT sale_item_id
        INTO selected_sale_item
        FROM public.sale_items si
        JOIN public.sales s ON s.sale_id = si.sale_id
        WHERE s.business_id = bid
          AND s.business_unit_id = buid
          AND s.user_patient_id = selected_patient
          AND si.service_id = selected_service
        ORDER BY s.created_at DESC
        LIMIT 1;

        SELECT 1 INTO appointment_exists
        FROM public.appointments
        WHERE business_id = bid
          AND user_patient_id = selected_patient
          AND start_time = appointment_start
        LIMIT 1;

        IF appointment_exists IS NULL THEN
          INSERT INTO public.appointments (
            user_patient_id,
            business_id,
            business_unit_id,
            user_professional_id,
            service_id,
            sale_item_id,
            start_time,
            end_time,
            status,
            source,
            notes_public,
            created_at
          )
          VALUES (
            selected_patient,
            bid,
            buid,
            selected_professional,
            selected_service,
            selected_sale_item,
            appointment_start,
            appointment_end,
            current_status,
            current_source,
            CASE current_status
              WHEN 'completed' THEN 'Sessão concluída com acompanhamento completo.'
              WHEN 'canceled' THEN 'Paciente cancelou com antecedência de 24h.'
              WHEN 'rescheduled' THEN 'Reagendamento solicitado para nova data.'
              WHEN 'no_show' THEN 'Paciente não compareceu, contato necessário.'
              WHEN 'confirmed' THEN 'Agendamento confirmado via plataforma.'
              ELSE 'Agendamento aguardando confirmação.'
            END,
            appointment_start - INTERVAL '1 day'
          );
        END IF;

        IF current_status = 'completed' THEN
          rating_value := 4 + ((appointment_idx % 2));
          feedback_comment := CASE WHEN rating_value = 5 THEN 'Experiência excelente, resultados perceptíveis.' ELSE 'Atendimento muito bom, seguirei com o protocolo.' END;

          IF NOT EXISTS (
            SELECT 1 FROM public.patient_feedbacks
            WHERE business_id = bid
              AND user_patient_id = selected_patient
              AND appointment_id = (
                SELECT appointment_id FROM public.appointments
                WHERE business_id = bid AND user_patient_id = selected_patient AND start_time = appointment_start LIMIT 1
              )
          ) THEN
            INSERT INTO public.patient_feedbacks (
              business_id,
              business_unit_id,
              appointment_id,
              user_patient_id,
              rating,
              comment,
              created_at
            )
            SELECT
              bid,
              buid,
              appointment_id,
              selected_patient,
              rating_value,
              feedback_comment,
              appointment_end
            FROM public.appointments
            WHERE business_id = bid AND user_patient_id = selected_patient AND start_time = appointment_start
            LIMIT 1;
          END IF;
        END IF;

        IF current_status IN ('completed','confirmed','rescheduled') THEN
          IF question_skin_id IS NOT NULL THEN
            IF NOT EXISTS (
              SELECT 1
              FROM public.anamnesis_answers
              WHERE business_id = bid
                AND user_patient_id = selected_patient
                AND anamnesis_question_id = question_skin_id
            ) THEN
              INSERT INTO public.anamnesis_answers (business_id, user_patient_id, anamnesis_question_id, answer_value, created_at)
              VALUES (bid, selected_patient, question_skin_id, CASE ((appointment_idx + 1) % 4)
                WHEN 0 THEN 'Normal'
                WHEN 1 THEN 'Mista'
                WHEN 2 THEN 'Seca'
                ELSE 'Oleosa'
              END, appointment_start);
            END IF;
          END IF;

          IF question_health_id IS NOT NULL THEN
            IF NOT EXISTS (
              SELECT 1
              FROM public.anamnesis_answers
              WHERE business_id = bid
                AND user_patient_id = selected_patient
                AND anamnesis_question_id = question_health_id
            ) THEN
              INSERT INTO public.anamnesis_answers (business_id, user_patient_id, anamnesis_question_id, answer_value, created_at)
              VALUES (bid, selected_patient, question_health_id, CASE ((appointment_idx + 2) % 3)
                WHEN 0 THEN 'Não'
                WHEN 1 THEN 'Sim, alergias leves'
                ELSE 'Uso de medicamentos controlados'
              END, appointment_start);
            END IF;
          END IF;
        END IF;
  END LOOP;
  END IF;
  END;

  RAISE NOTICE '=== DEMO ACCOUNTS ===';
  FOR demo_user_record IN
    SELECT email, role_slug, password
    FROM tmp_demo_credentials
    ORDER BY role_slug, email
  LOOP
    RAISE NOTICE 'role=% email=% password=%', demo_user_record.role_slug, demo_user_record.email, demo_user_record.password;
  END LOOP;

  -- (audit removida daqui; será executada fora do bloco DO)

  -- Preencher campos faltantes em usuários existentes
  UPDATE public.users u
  SET cpf = COALESCE(cpf, LPAD((ABS(HASHTEXT(u.email)) % 999999999)::text, 9, '0') || '-' || LPAD((ABS(HASHTEXT(u.email)) % 100)::text, 2, '0')),
      birth_date = COALESCE(birth_date, DATE '1985-01-01' + (ABS(HASHTEXT(u.email)) % 3650 || ' days')::interval),
      email_verified_at = COALESCE(email_verified_at, NOW()),
      updated_at = NOW()
  FROM public.memberships m
  WHERE m.user_id = u.user_id
    AND m.business_id = bid
    AND (u.cpf IS NULL OR u.birth_date IS NULL OR u.email_verified_at IS NULL);

  -- Preencher campos faltantes em pacientes existentes
  UPDATE public.user_patients up
  SET notes_private = COALESCE(notes_private, 'Paciente sem observações privadas registradas.'),
      notes_public = COALESCE(notes_public, 'Paciente sem observações públicas registradas.'),
      address_street = COALESCE(address_street, 'Rua ' || LPAD((ABS(HASHTEXT(u.email)) % 1000)::text, 3, '0')),
      address_number = COALESCE(address_number, (100 + (ABS(HASHTEXT(u.email)) % 900))::text),
      address_complement = COALESCE(address_complement, CASE WHEN ABS(HASHTEXT(u.email)) % 3 = 0 THEN 'Apto ' || (ABS(HASHTEXT(u.email)) % 200)::text ELSE NULL END),
      address_neighborhood = COALESCE(address_neighborhood, (ARRAY['Centro', 'Savassi', 'Funcionários', 'Lourdes', 'Santo Antônio', 'Barro Preto', 'Floresta', 'Santa Efigênia'])[(ABS(HASHTEXT(u.email)) % 8) + 1]),
      address_city = COALESCE(address_city, 'Belo Horizonte'),
      address_state = COALESCE(address_state, 'MG'),
      address_zip_code = COALESCE(address_zip_code, '30130-' || LPAD((ABS(HASHTEXT(u.email)) % 1000)::text, 3, '0')),
      updated_at = NOW()
  FROM public.users u
  JOIN public.memberships m ON m.user_id = u.user_id
  WHERE up.user_id = u.user_id
    AND m.business_id = bid
    AND (notes_private IS NULL OR notes_public IS NULL OR address_street IS NULL);

END $$ LANGUAGE plpgsql;

-- Verificação final: contar agendamentos fora do horário de trabalho / unidade / overrides
DO $$
DECLARE
  invalid_count int := 0;
BEGIN
  SELECT COUNT(*) INTO invalid_count
  FROM public.appointments a
  JOIN public.users u ON u.user_id = a.user_professional_id
  LEFT JOIN public.user_professionals up ON up.user_id = u.user_id
  LEFT JOIN public.professional_schedules ps
    ON ps.business_unit_id = a.business_unit_id
   AND ps.user_professional_id = up.user_professional_id
   AND ps.day_of_week = EXTRACT(DOW FROM a.start_time)::int
  LEFT JOIN public.business_unit_hours h
    ON h.business_unit_id = a.business_unit_id
   AND h.day_of_week = EXTRACT(DOW FROM a.start_time)::int
  WHERE (
    ps.professional_schedule_id IS NULL OR
    a.start_time::time < GREATEST(ps.start_time, COALESCE(h.opening_time, ps.start_time)) OR
    a.end_time::time  > LEAST(ps.end_time,  COALESCE(h.closing_time, ps.end_time)) OR
    COALESCE(h.is_closed, false)
  )
  OR EXISTS (
    SELECT 1 FROM public.schedule_overrides o
    WHERE o.user_professional_id = a.user_professional_id
      AND o.start_time < a.end_time
      AND o.end_time > a.start_time
    LIMIT 1
  );

  RAISE NOTICE 'Agendamentos inválidos após seeds: %', invalid_count;
END $$ LANGUAGE plpgsql;

COMMIT;
