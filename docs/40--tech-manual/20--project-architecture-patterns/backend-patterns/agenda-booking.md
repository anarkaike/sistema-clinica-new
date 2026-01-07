---
title: Agenda · Booking Flow
subtitle: Domain + Application + Infra
description: Como eventos do domínio Agenda são processados pelo Application Layer até acionar notificações e sincronização.
status: active
updated_at: 2026-01-07
---

> 📚 Caminho: [Tech Manual](../../README.md) ▸ [Backend Patterns](README.md) ▸ Agenda · Booking Flow

# 🗂️ Visão Geral

O contexto **Agenda** usa a separação Domain/Application/Infrastructure para permitir reservas consistentes e sincronizadas.  
Os elementos principais:

| Camada | Responsáveis | Arquivos |
| --- | --- | --- |
| Domain | Eventos e Value Objects (imutáveis) | `app/Domain/Agenda/Events/*`, `app/Domain/Agenda/ValueObjects/*` |
| Application | Commands, Handlers e Services com orchestrations | `app/Application/Agenda/*` |
| Infrastructure | Controllers, Listeners queueáveis, Services externos | `app/Http/Controllers/Api/AppointmentController.php`, `app/Listeners/HandleAppointmentBooked.php`, `app/Services/*` |

## Fluxo de agendamento

1. **Entrada**: `AppointmentController@store` recebe payload validado (`AppointmentRequest`) e cria `BookAppointmentCommand`.
2. **Application Handler**: `BookAppointmentHandler`
   - Usa `BookAppointmentData` (Value Object) para representar o payload.
   - Persiste `Appointment` via `AppointmentRepositoryInterface`.
   - Faz lock/consumo de créditos via `SaleItemConsumptionService`.
   - Dentro de uma transação, cria o registro e marca o crédito.
3. **Eventos de domínio**:
   - `AppointmentBooked` (`app/Domain/Agenda/Events/AppointmentBooked.php`) é disparado.
   - Também dispara `ModelChanged` para replicação offline.
4. **Listeners**:
   - `HandleAppointmentBooked` (queueável) envia notificações usando `NotificationService`.
5. **Sincronização**:
   - `SyncableController` + `AppointmentService` expõem endpoint `sync()` reutilizando o domínio (TimeSlot, etc.).

## Regras e boas práticas

- **Domain**: nunca acoplar a `Request`/`Eloquent` diretamente; use Value Objects (ex.: `TimeSlot`).
- **Application**:
  - Commands são simples DTOs (`BookAppointmentCommand`).
  - Handlers devem ser idempotentes e despachar eventos dentro de `dispatchEvents`.
  - Injeção por contrato (`AppointmentRepositoryInterface`) facilita testes.
- **Infra**:
  - Controllers continuam “magros” (validam e delegam).
  - Listeners `ShouldQueue` para isolar operações lentas (envio de notificação, integrações externas).

## Observabilidade

- Logs relevantes:
  - `[BookAppointmentHandler]` em caso de falha na transação.
  - `[HandleAppointmentBooked]` para ausência de dados suficientes (business/user).
- Eventos podem ser monitorados por `ModelChanged` + pipeline de insights, assim que sensores forem configurados.

## Pontos de extensão

- Adicionar novos listeners para `AppointmentBooked` (ex.: webhooks) sem tocar no handler.
- Expandir Value Objects na pasta `app/Domain/Agenda/ValueObjects`.
- Expôr novos Commands para fluxos como reagendamento/cancelamento.

> ✍️ Sempre que alterar o fluxo, atualizar este documento e adicionar o comentário `// 📘 Docs: .../agenda-booking.md` nas classes alteradas.
