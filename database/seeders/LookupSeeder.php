<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LookupSeeder extends Seeder
{
    public function run(): void
    {
        DB::statement(<<<SQL
INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, created_at) VALUES
  ('status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('status', 'draft', 'Rascunho', 3, true, '#F59E0B', NOW()),
  ('user_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('user_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('role_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('role_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('service_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('service_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('service_category_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('service_category_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('appointment_status', 'pending', 'Pendente', 1, true, '#D97706', NOW()),
  ('appointment_status', 'confirmed', 'Confirmado', 2, true, '#059669', NOW()),
  ('appointment_status', 'rescheduled', 'Reagendado', 3, true, '#2563EB', NOW()),
  ('appointment_status', 'completed', 'Concluído', 4, true, '#16A34A', NOW()),
  ('appointment_status', 'canceled', 'Cancelado', 5, true, '#DC2626', NOW()),
  ('appointment_status', 'no_show', 'No-show', 6, true, '#6B7280', NOW()),
  ('transaction_status', 'pending', 'Pendente', 1, true, '#F59E0B', NOW()),
  ('transaction_status', 'paid', 'Pago', 2, true, '#10B981', NOW()),
  ('transaction_status', 'failed', 'Falhou', 3, true, '#EF4444', NOW()),
  ('transaction_status', 'refunded', 'Estornado', 4, true, '#6366F1', NOW()),
  ('plan_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('plan_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('module_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('module_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('notification_status', 'unread', 'Não lida', 1, true, '#F59E0B', NOW()),
  ('notification_status', 'read', 'Lida', 2, true, '#2563EB', NOW()),
  ('notification_category', 'appointments', 'Agenda', 1, true, '#3B82F6', NOW()),
  ('notification_category', 'financial', 'Financeiro', 2, true, '#10B981', NOW()),
  ('notification_category', 'system', 'Sistema', 3, true, '#64748B', NOW()),
  ('notification_category', 'compliance', 'Compliance', 4, true, '#EF4444', NOW()),
  ('notification_subcategory', 'generic', 'Genérica', 1, true, '#64748B', NOW()),
  ('notification_subcategory', 'booking-created', 'Agendamento criado', 2, true, '#10B981', NOW()),
  ('notification_subcategory', 'booking-updated', 'Agendamento atualizado', 3, true, '#2563EB', NOW()),
  ('notification_subcategory', 'booking-cancelled', 'Agendamento cancelado', 4, true, '#EF4444', NOW()),
  ('notification_subcategory', 'payment-received', 'Pagamento recebido', 5, true, '#10B981', NOW()),
  ('notification_subcategory', 'invoice-overdue', 'Fatura em atraso', 6, true, '#F59E0B', NOW()),
  ('notification_subcategory', 'system-alert', 'Alerta do sistema', 7, true, '#EF4444', NOW()),
  ('notification_subcategory', 'security-warning', 'Aviso de segurança', 8, true, '#F59E0B', NOW()),
  ('patient_origin', 'indication', 'Indicação', 1, true, '#10B981', NOW()),
  ('patient_origin', 'google_ads', 'Google Ads', 2, true, '#4285F4', NOW()),
  ('patient_origin', 'google_search', 'Google/Busca', 3, true, '#4285F4', NOW()),
  ('patient_origin', 'social_media', 'Redes Sociais', 4, true, '#7C3AED', NOW()),
  ('patient_origin', 'instagram', 'Instagram', 5, true, '#C13584', NOW()),
  ('patient_origin', 'facebook', 'Facebook', 6, true, '#1877F2', NOW()),
  ('patient_origin', 'whatsapp', 'WhatsApp', 7, true, '#25D366', NOW()),
  ('patient_origin', 'events', 'Eventos', 8, true, '#6366F1', NOW()),
  ('patient_origin', 'partnerships', 'Parcerias', 9, true, '#14B8A6', NOW()),
  ('patient_origin', 'website', 'Website', 10, true, '#64748B', NOW()),
  ('patient_origin', 'others', 'Outros', 99, true, '#6B7280', NOW()),
  ('schedule_status', 'available', 'Disponível', 1, true, '#16A34A', NOW()),
  ('schedule_status', 'unavailable', 'Indisponível', 2, true, '#9CA3AF', NOW()),
  ('package_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('package_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW()),
  ('item_status', 'active', 'Ativo', 1, true, '#16A34A', NOW()),
  ('item_status', 'inactive', 'Inativo', 2, true, '#6B7280', NOW())
ON CONFLICT (type, value) DO NOTHING;
SQL);

        DB::statement(<<<SQL
INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, metadata, updated_at)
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
  metadata = COALESCE(lookups.metadata, EXCLUDED.metadata),
  updated_at = NOW();
SQL);

        DB::statement(<<<SQL
WITH upsert_category AS (
  INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, metadata, created_at, updated_at)
  VALUES
    ('notification_category', 'appointments', 'Agenda', 1, true, '#3B82F6', '{"description":"Eventos de agenda"}'::json, NOW(), NOW()),
    ('notification_category', 'financial', 'Financeiro', 2, true, '#10B981', '{"description":"Eventos financeiros"}'::json, NOW(), NOW()),
    ('notification_category', 'system', 'Sistema', 3, true, '#64748B', '{"description":"Alertas do sistema"}'::json, NOW(), NOW()),
    ('notification_category', 'compliance', 'Compliance', 4, true, '#EF4444', '{"description":"Avisos de segurança/compliance"}'::json, NOW(), NOW())
  ON CONFLICT (type, value) DO UPDATE
    SET label = EXCLUDED.label,
        is_active = EXCLUDED.is_active,
        color_hex = COALESCE(lookups.color_hex, EXCLUDED.color_hex),
        metadata = COALESCE(lookups.metadata, EXCLUDED.metadata),
        updated_at = NOW()
  RETURNING lookup_id, value
)
SELECT 1;
SQL);

        DB::statement(<<<SQL
WITH upsert_subcategory AS (
  INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, metadata, created_at, updated_at)
  VALUES
    ('notification_subcategory', 'generic', 'Genérica', 1, true, '#64748B', '{"category":"system"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-created', 'Agendamento criado', 2, true, '#10B981', '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-updated', 'Agendamento atualizado', 3, true, '#2563EB', '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'booking-cancelled', 'Agendamento cancelado', 4, true, '#EF4444', '{"category":"appointments"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'payment-received', 'Pagamento recebido', 5, true, '#10B981', '{"category":"financial"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'invoice-overdue', 'Fatura em atraso', 6, true, '#F59E0B', '{"category":"financial"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'system-alert', 'Alerta do sistema', 7, true, '#EF4444', '{"category":"system"}'::json, NOW(), NOW()),
    ('notification_subcategory', 'security-warning', 'Aviso de segurança', 8, true, '#F59E0B', '{"category":"compliance"}'::json, NOW(), NOW())
  ON CONFLICT (type, value) DO UPDATE
    SET label = EXCLUDED.label,
        is_active = EXCLUDED.is_active,
        color_hex = COALESCE(lookups.color_hex, EXCLUDED.color_hex),
        metadata = COALESCE(lookups.metadata, EXCLUDED.metadata),
        updated_at = NOW()
  RETURNING lookup_id, value
)
SELECT 1;
SQL);
    }
}
