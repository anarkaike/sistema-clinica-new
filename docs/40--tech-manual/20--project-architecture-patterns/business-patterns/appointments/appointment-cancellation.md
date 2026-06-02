---
title: Regra · Cancelar Atendimento
subtitle: business-patterns/appointments
description: Cancelamento de um agendamento por mudança de status ou soft delete, com notificação.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Appointments](README.md) > Cancelar

# 🚫 Regra: Cancelar Atendimento (Cancellation)

**Encerra um agendamento que não será realizado, por mudança de status para `canceled` ou por remoção (soft delete).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Caminho A (status)** | `AppointmentController@update` → `status_lookup_id = canceled` |
| **Caminho B (remoção)** | `AppointmentController@destroy` → soft delete (`deleted_at`) |
| **Efeito (A)** | `AppointmentObserver@updated` → notificação "Agendamento atualizado" |
| **Efeito (B)** | `AppointmentObserver@deleted` → notificação "Agendamento cancelado" |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Cancelar por status
  Dado um agendamento "pending" ou "confirmed"
  Quando o status muda para "canceled"
  Então a mudança é auditada
  E uma notificação é gerada

Cenário: Cancelar por remoção (soft delete)
  Dado um agendamento existente
  Quando o agendamento é removido
  Então deleted_at é preenchido (registro preservado)
  E a notificação "Agendamento cancelado" é gerada
```

## 🔒 Regras & Invariantes

1. **Soft delete**: a remoção nunca apaga fisicamente — `Appointment` usa `SoftDeletes` (mantém histórico/auditoria e sincronização via tombstone).
2. **Auditoria**: mudança de status para `canceled` é auditada.
3. **Notificação**: `AppointmentObserver@deleted` chama `NotificationService::notifyAppointmentCancelled`.
4. **Isolamento por tenant** e autorização via `AppointmentPolicy`.

## 💻 Implementação

```php
// app/Observers/AppointmentObserver.php
public function deleted(Appointment $appointment): void
{
    $this->createAppointmentNotification($appointment, 'cancelled');
}
```

> [!WARNING]
> **Limitação atual — crédito não é devolvido**: se o agendamento consumiu um `SaleItem` (pacote), o cancelamento **não** libera/estorna esse crédito automaticamente. O `SaleItemConsumptionService` expõe apenas `reserveSaleItem()` e `markConsumed()` — **não há** método de release. Implementar a devolução de crédito no cancelamento é um ponto de extensão importante (idealmente um `CancelAppointmentCommand` que reverta o consumo dentro de transação e emita evento financeiro via [Finance Outbox](../../backend-patterns/finance-outbox.md)).

> [!NOTE]
> Definir política de cancelamento (prazo mínimo, cobrança de no-show) é uma decisão de negócio ainda não codificada.

---

> 🔗 **Veja também**: [Agendar](appointment-scheduling.md) • [Reagendar](appointment-rescheduling.md) • [Soft Deletes](../../database-patterns/soft-deletes.md)
