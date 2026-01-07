---
title: Agenda · Notifications Flow
subtitle: Domain events → NotificationService → SystemNotification
description: Como o domínio Agenda gera notificações internas padronizadas, resolvendo lookups e preparando integrações externas.
status: active
updated_at: 2026-01-07
---

> 📚 Caminho: [Tech Manual](../../README.md) ▸ [Backend Patterns](README.md) ▸ Agenda · Notifications Flow

# 🔔 Visão Geral

As notificações internas são armazenadas em `system_notifications` e consumidas pelo front/Admin para alertar profissionais. O fluxo cobre:

1. **Gatilhos** (Domain / Infra):
   - `AppointmentObserver` (Eloquent events `created|updated|deleted`).
   - `HandleAppointmentBooked` (listener queueável do evento `AppointmentBooked`).
   - `PatientFeedbackObserver` (feedbacks recém criados).
2. **Serviço central**: `App\Services\NotificationService`
   - Resolve lookups (`notification_category`, `notification_subcategory`, `notification_status`) e cria o registro.
   - Oferece helpers semânticos (`notifyAppointmentCreated/Updated/Cancelled`, `notifyPatientFeedbackReceived`).
3. **Persistência**: `App\Models\SystemNotification`
   - Guarda metadados (business, user, lookup IDs, entidade relacionada) e suporta soft-delete + sync scopes.

## Fluxos principais

| Contexto | Entry point | Método NotificationService | Lookups usados |
| --- | --- | --- | --- |
| Reserva confirmada (controller/handler) | `HandleAppointmentBooked` | `notifyAppointmentCreated` | `notification_category: appointments`, `notification_subcategory: booking-created` |
| Observers Eloquent (Agenda) | `AppointmentObserver@created|updated|deleted` | `notifyAppointmentCreated/Updated/Cancelled` | `appointments` + `booking-*` |
| Feedback de paciente | `PatientFeedbackObserver@created` | `notifyPatientFeedbackReceived` | `notification_category: system`, `notification_subcategory: generic` |

## Estrutura do NotificationService

Arquivo: `app/Services/NotificationService.php`

- Resolve lookups com cache interno (`static $lookupCache`).
- Lança warnings quando `category` inexistente e logs de erro se o insert falhar.
- Usa `SystemNotification::create` com campos obrigatórios:
  - `business_id`, `business_unit_id`, `user_id`
  - `title`, `message`, `type`, `status`
  - `category_lookup_id`, `subcategory_lookup_id`, `status_lookup_id`
  - `related_entity_type`, `related_entity_id` (opcional)

### Convenções de lookup

| Tipo (`type`) | Valores padrão | Uso |
| --- | --- | --- |
| `notification_category` | `appointments`, `system` | Agrupa notificações (Agenda vs sistema amplo). |
| `notification_subcategory` | `booking-created`, `booking-updated`, `booking-cancelled`, `generic` | Define o template/icone. |
| `notification_status` | `unread`, `read` | Status do card. |

> ✅ Sempre garantir que os lookups estejam ativos (`is_active = true`) em ambientes de teste/dev para que o serviço funcione.

## Canais e Futuras Integrações

- Hoje apenas **Database** (tabela `system_notifications`).
- Estrutura já suporta:
  - Fan-out para push/email/SMS a partir dos observers/listeners.
  - Integração com Mail/SMS providers usando os mesmos eventos.
- Para criar um novo canal, mantenha o fluxo:
  1. Domain event ou Observer.
  2. Serviço que converte para `SystemNotification`.
  3. (Opcional) Service que despacha para provedores externos usando `NotificationSetting` para preferências.

## Padrões

- **Controllers e Handlers** nunca devem criar notificações diretamente; sempre use `NotificationService`.
- **Observers/Listeners** precisam validar pré-condições (business/user) antes de chamar o serviço para evitar ruído.
- **Testes**: Use `NotificationService::clearLookupCache()` para evitar interferência entre cenários e crie lookups explícitos com `LookupFactory`.

## Referências

- `app/Listeners/HandleAppointmentBooked.php`
- `app/Observers/AppointmentObserver.php`
- `app/Observers/PatientFeedbackObserver.php`
- `app/Services/NotificationService.php`
- `app/Providers/NotificationSettingServiceProvider.php`

> ✍️ Ao alterar qualquer fluxo de notificação, atualize este documento e adicione `// 📘 Docs: .../notifications.md` nas classes afetadas.
