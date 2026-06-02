---
title: Regra · Confirmação e Comparecimento
subtitle: business-patterns/appointments
description: Transições de status de confirmação, comparecimento (completed) e falta (no_show) de um agendamento.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Appointments](README.md) > Confirmação/Comparecimento

# ✅ Regra: Confirmação & Comparecimento

**Governa as transições de status após a reserva: confirmação do paciente, registro de comparecimento (`completed`) e de falta (`no_show`).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Entrada** | `AppointmentController@update` (PATCH) → `AppointmentRequest` |
| **Mecanismo** | Alteração de `status_lookup_id` (lookup `appointment_status`) |
| **Estados** | `pending` → `confirmed` → `completed` \| `no_show` |
| **Efeito** | `AppointmentObserver@updated` → notificação "Agendamento atualizado" |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Confirmar agendamento
  Dado um agendamento "pending"
  Quando o status muda para "confirmed"
  Então a mudança é auditada
  E uma notificação de atualização é gerada

Cenário: Registrar comparecimento
  Dado um agendamento "confirmed"
  Quando o status muda para "completed"
  Então o atendimento é considerado realizado

Cenário: Registrar falta (no-show)
  Dado um agendamento "confirmed" cujo horário passou sem comparecimento
  Quando o status muda para "no_show"
  Então o agendamento é encerrado como falta
```

## 🔒 Regras & Invariantes

1. **Status via lookup**: somente valores de `appointment_status` (`confirmed`, `completed`, `no_show`) — nunca strings livres.
2. **Auditoria obrigatória**: alteração de `status_lookup_id` é registrada (`$auditInclude`).
3. **Notificação em mudança significativa**: `AppointmentObserver@updated` só notifica quando `start_time`, `end_time` ou `status_lookup_id` mudam (`wasChanged`).
4. **Isolamento por tenant**: alterações restritas ao `business_id` do contexto (`TenantOwned` + `AppointmentPolicy`).

## 💻 Implementação

```php
// app/Observers/AppointmentObserver.php
public function updated(Appointment $appointment): void
{
    if ($appointment->wasChanged(['start_time', 'end_time', 'status_lookup_id'])) {
        $this->createAppointmentNotification($appointment, 'updated');
    }
}
```

A resolução do `status_lookup_id` correto é feita consultando o `Lookup` por `type = 'appointment_status'` e o `slug` desejado (ver [Lookups](../../../00--lookups.md)).

> [!NOTE]
> **Extensão sugerida**: hoje a confirmação/comparecimento ocorre por **update genérico** de status. Um `Command` dedicado (ex.: `ConfirmAppointmentCommand` / `MarkAttendanceCommand`) tornaria as transições explícitas e validáveis (transições proibidas, p.ex. `canceled → completed`). Ver pontos de extensão em [Agenda · Booking Flow](../../backend-patterns/agenda-booking.md).

---

> 🔗 **Veja também**: [Agendar](appointment-scheduling.md) • [Cancelar](appointment-cancellation.md) • [Notifications](../../backend-patterns/notifications.md)
