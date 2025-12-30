<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LookupSeeder extends Seeder
{
    public function run(): void
    {
        DB::statement($this->sqlWithCompatibleNow(<<<'SQL'
INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, created_at) VALUES

  -- STATUS - Ativo/Inativo/Rascunho
  ('status', 'active',    'Ativo',    1, true, NULL, NOW()),
  ('status', 'inactive',  'Inativo',  2, true, NULL, NOW()),
  ('status', 'draft',     'Rascunho', 3, true, NULL, NOW()),

  -- STATUS de Usuários - Ativo/Inativo/Bloqueado/Suspenso
  ('user_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('user_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),
  ('user_status', 'blocked',    'Bloqueado',  3, true, NULL, NOW()),
  ('user_status', 'suspended',  'Suspenso',   3, true, NULL, NOW()),

  -- STATUS de Perfis de Usuários - Ativo/Inativo
  ('role_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('role_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Serviços - Ativo/Inativo
  ('service_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('service_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Categorias de Serviços - Ativo/Inativo
  ('service_category_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('service_category_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Agendamentos - Pendente/Confirmado/Reagendado/Concluído/Cancelado/No-show
  ('appointment_status', 'pending',     'Pendente',    1, true, '#D97706', NOW()),
  ('appointment_status', 'confirmed',   'Confirmado',  2, true, '#059669', NOW()),
  ('appointment_status', 'rescheduled', 'Reagendado',  3, true, '#2563EB', NOW()),
  ('appointment_status', 'completed',   'Concluído',   4, true, '#16A34A', NOW()),
  ('appointment_status', 'canceled',    'Cancelado',   5, true, '#DC2626', NOW()),
  ('appointment_status', 'no_show',     'No-show',     6, true, '#6B7280', NOW()),
  ('transaction_status', 'pending',     'Pendente',    1, true, NULL, NOW()),
  ('transaction_status', 'paid',        'Pago',        2, true, NULL, NOW()),
  ('transaction_status', 'failed',      'Falhou',      3, true, NULL, NOW()),
  ('transaction_status', 'refunded',    'Estornado',   4, true, NULL, NOW()),

  -- STATUS de Planos - Ativo/Inativo
  ('plan_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('plan_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Módulos - Ativo/Inativo
  ('module_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('module_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Notificações - Não lida/Lida
  ('notification_status', 'unread',     'Não lida', 1, true, NULL, NOW()),
  ('notification_status', 'read',       'Lida',     2, true, NULL, NOW()),

  -- CATEGORIAS de Notificações - Agenda/Financeiro/Sistema/Compliance
  ('notification_category', 'appointments', 'Agenda',     1, true, NULL, NOW()),
  ('notification_category', 'financial',    'Financeiro', 2, true, NULL, NOW()),
  ('notification_category', 'system',       'Sistema',    3, true, NULL, NOW()),
  ('notification_category', 'compliance',   'Compliance', 4, true, NULL, NOW()),

  -- SUBCATEGORIAS de Notificações - Genérica/Agendamento criado/Atualizado/Cancelado/Pagamento recebido/Fatura em atraso/Alerta do sistema/Aviso de segurança
  ('notification_subcategory', 'generic',           'Genérica',               1, true, NULL, NOW()),
  ('notification_subcategory', 'booking-created',   'Agendamento criado',     2, true, NULL, NOW()),
  ('notification_subcategory', 'booking-updated',   'Agendamento atualizado', 3, true, NULL, NOW()),
  ('notification_subcategory', 'booking-cancelled', 'Agendamento cancelado',  4, true, NULL, NOW()),
  ('notification_subcategory', 'payment-received',  'Pagamento recebido',     5, true, NULL, NOW()),
  ('notification_subcategory', 'invoice-overdue',   'Fatura em atraso',       6, true, NULL, NOW()),
  ('notification_subcategory', 'system-alert',      'Alerta do sistema',      7, true, NULL, NOW()),
  ('notification_subcategory', 'security-warning',  'Aviso de segurança',     8, true, NULL, NOW()),

  -- ORIGENS de Pacientes - Indicação/Google Ads/Google/Busca/Redes Sociais/Instagram/Facebook/WhatsApp/Eventos/Parcerias/Website/Outros
  ('patient_origin', 'indication',    'Indicação',      1, true, NULL,  NOW()),
  ('patient_origin', 'google_ads',    'Google Ads',     2, true, NULL,  NOW()),
  ('patient_origin', 'google_search', 'Google/Busca',   3, true, NULL,  NOW()),
  ('patient_origin', 'social_media',  'Redes Sociais',  4, true, NULL,  NOW()),
  ('patient_origin', 'instagram',     'Instagram',      5, true, NULL,  NOW()),
  ('patient_origin', 'facebook',      'Facebook',       6, true, NULL,  NOW()),
  ('patient_origin', 'whatsapp',      'WhatsApp',       7, true, NULL,  NOW()),
  ('patient_origin', 'events',        'Eventos',        8, true, NULL,  NOW()),
  ('patient_origin', 'partnerships',  'Parcerias',      9, true, NULL,  NOW()),
  ('patient_origin', 'website',       'Website',        10, true, NULL, NOW()),
  ('patient_origin', 'others',        'Outros',         99, true, NULL, NOW()),

  -- STATUS de Horários - Disponível/Indisponível
  ('schedule_status', 'available',    'Disponível',   1, true, NULL,  NOW()),
  ('schedule_status', 'unavailable',  'Indisponível', 2, true, NULL,  NOW()),

  -- STATUS de Pacotes - Ativo/Inativo
  ('package_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('package_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- STATUS de Itens - Ativo/Inativo
  ('item_status', 'active',     'Ativo',      1, true, NULL, NOW()),
  ('item_status', 'inactive',   'Inativo',    2, true, NULL, NOW()),

  -- PAPÉIS de Usuários em Documentos - Autor/Seguindo/Co-Autor/Revisor/Solicitante
  ('doc_user_role', 'author',     'Autor',        1, true, NULL, NOW()),
  ('doc_user_role', 'following', 'Seguindo',     2, true, NULL, NOW()),
  ('doc_user_role', 'co_author',  'Co-Autor',     3, true, NULL, NOW()),
  ('doc_user_role', 'reviewer',   'Revisor',      4, true, NULL, NOW()),
  ('doc_user_role', 'requester',  'Solicitante',  5, true, NULL, NOW())
ON CONFLICT (type, value) DO UPDATE
SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active,
  updated_at = NOW();
SQL));

        DB::statement($this->sqlWithCompatibleNow(<<<'SQL'
INSERT INTO lookups (type, value, label, display_order, is_active, color_hex, metadata, updated_at)
VALUES
  ('sale_status', 'open',           'Aberta',             1, true, '#3B82F6', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'quotation',      'Orçamento',          2, true, '#8B5CF6', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'pre_evaluation', 'Pré-avaliação',      3, true, '#6366F1', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'pending',        'Pendente',           4, true, '#F97316', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'partially_paid', 'Parcialmente Pago',  5, true, '#FACC15', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'paid',           'Pago',               6, true, '#10B981', '{"domain":"sales"}'::jsonb, NOW()),
  ('sale_status', 'cancelled',      'Cancelada',          7, true, '#EF4444', '{"domain":"sales"}'::jsonb, NOW())
ON CONFLICT (type, value) DO UPDATE
SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active,
  color_hex = EXCLUDED.color_hex,
  metadata = COALESCE(lookups.metadata, EXCLUDED.metadata),
  updated_at = NOW();
SQL));

        $this->upsertLookups([
            [
                'type' => 'notification_category',
                'value' => 'appointments',
                'label' => 'Agenda',
                'display_order' => 1,
                'is_active' => true,
                'metadata' => ['description' => 'Eventos de agenda'],
            ],
            [
                'type' => 'notification_category',
                'value' => 'financial',
                'label' => 'Financeiro',
                'display_order' => 2,
                'is_active' => true,
                'metadata' => ['description' => 'Eventos financeiros'],
            ],
            [
                'type' => 'notification_category',
                'value' => 'system',
                'label' => 'Sistema',
                'display_order' => 3,
                'is_active' => true,
                'metadata' => ['description' => 'Alertas do sistema'],
            ],
            [
                'type' => 'notification_category',
                'value' => 'compliance',
                'label' => 'Compliance',
                'display_order' => 4,
                'is_active' => true,
                'metadata' => ['description' => 'Avisos de segurança/compliance'],
            ],
        ]);

        $this->upsertLookups([
            [
                'type' => 'notification_subcategory',
                'value' => 'generic',
                'label' => 'Genérica',
                'display_order' => 1,
                'is_active' => true,
                'metadata' => ['category' => 'system'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'booking-created',
                'label' => 'Agendamento criado',
                'display_order' => 2,
                'is_active' => true,
                'metadata' => ['category' => 'appointments'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'booking-updated',
                'label' => 'Agendamento atualizado',
                'display_order' => 3,
                'is_active' => true,
                'metadata' => ['category' => 'appointments'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'booking-cancelled',
                'label' => 'Agendamento cancelado',
                'display_order' => 4,
                'is_active' => true,
                'metadata' => ['category' => 'appointments'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'payment-received',
                'label' => 'Pagamento recebido',
                'display_order' => 5,
                'is_active' => true,
                'metadata' => ['category' => 'financial'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'invoice-overdue',
                'label' => 'Fatura em atraso',
                'display_order' => 6,
                'is_active' => true,
                'metadata' => ['category' => 'financial'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'system-alert',
                'label' => 'Alerta do sistema',
                'display_order' => 7,
                'is_active' => true,
                'metadata' => ['category' => 'system'],
            ],
            [
                'type' => 'notification_subcategory',
                'value' => 'security-warning',
                'label' => 'Aviso de segurança',
                'display_order' => 8,
                'is_active' => true,
                'metadata' => ['category' => 'compliance'],
            ],
        ]);
    }

    private function sqlWithCompatibleNow(string $sql): string
    {
        if (DB::getDriverName() === 'sqlite') {
            return str_replace(
                ['NOW()', '::jsonb', '::json'],
                ['CURRENT_TIMESTAMP', '', ''],
                $sql
            );
        }

        return $sql;
    }

    /**
     * @param  array<int, array<string, mixed>>  $records
     */
    private function upsertLookups(array $records): void
    {
        foreach ($records as $record) {
            DB::table('lookups')->updateOrInsert(
                [
                    'type' => $record['type'],
                    'value' => $record['value'],
                ],
                [
                    'label' => $record['label'],
                    'display_order' => $record['display_order'],
                    'is_active' => $record['is_active'],
                    'metadata' => isset($record['metadata']) ? json_encode($record['metadata']) : null,
                    'color_hex' => $record['color_hex'] ?? null,
                    'updated_at' => now(),
                    'created_at' => $record['created_at'] ?? now(),
                ]
            );
        }
    }
}
