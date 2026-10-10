---
title: Regras de Negócio · Appointments
subtitle: business-patterns/appointments
description: Regras de negócio do ciclo de vida do agendamento (criar, confirmar/comparecer, reagendar, cancelar).
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Arquitetura](../../README.md) > [Business Patterns](../README.md) > Appointments

# 📅 Regras de Negócio · Appointments

**Conjunto de regras que governam o ciclo de vida de um `Appointment` — da reserva à conclusão, incluindo reagendamento e cancelamento.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 🎯 Visão Geral

O domínio **Agenda** separa as camadas Domain / Application / Infrastructure (ver **[Agenda · Booking Flow](../../backend-patterns/agenda-booking.md)**). O ciclo de vida do agendamento é representado pelo lookup **`appointment_status`**:

| Slug | Rótulo | Cor | Significado |
| :--- | :--- | :--- | :--- |
| `pending` | Pendente | 🟠 | Reservado, aguardando confirmação |
| `confirmed` | Confirmado | 🟢 | Confirmado pelo paciente/recepção |
| `rescheduled` | Reagendado | 🔵 | Horário alterado |
| `completed` | Concluído | 🟢 | Atendimento realizado |
| `canceled` | Cancelado | 🔴 | Cancelado |
| `no_show` | No-show | ⚫ | Paciente não compareceu |

```mermaid
stateDiagram-v2
    [*] --> pending: criar (BookAppointment)
    pending --> confirmed: confirmar
    pending --> rescheduled: reagendar
    confirmed --> rescheduled: reagendar
    confirmed --> completed: comparecer
    confirmed --> no_show: não comparecer
    pending --> canceled: cancelar
    confirmed --> canceled: cancelar
    rescheduled --> confirmed: confirmar
    canceled --> [*]
    completed --> [*]
    no_show --> [*]
```

## 📑 Conteúdo

| Documento | Regra |
| :--- | :--- |
| **[appointment-scheduling.md](appointment-scheduling.md)** | Criação/reserva de agendamento (comando dedicado + consumo de crédito). |
| **[appointment-confirmation-attendance.md](appointment-confirmation-attendance.md)** | Confirmação, comparecimento (`completed`) e falta (`no_show`). |
| **[appointment-rescheduling.md](appointment-rescheduling.md)** | Alteração de horário. |
| **[appointment-cancellation.md](appointment-cancellation.md)** | Cancelamento (status ou soft delete). |

## 🤝 Convenções Locais

1. Cada arquivo segue o formato de **Regra de Negócio**: Definição → Cenários (Gherkin) → Regras/Invariantes → Implementação (referências de código).
2. Status sempre via `appointment_status` (`Lookup`), nunca strings soltas.
3. Toda mudança de `status_lookup_id`, `start_time`, `end_time` é **auditada** (`$auditInclude` em `Appointment`).

---

> 🔗 **Veja também**: [Agenda · Booking Flow](../../backend-patterns/agenda-booking.md) • [Entidade Appointment](../../../40--entities/entities/appointment.entity.md) • [Notifications](../../backend-patterns/notifications.md)
