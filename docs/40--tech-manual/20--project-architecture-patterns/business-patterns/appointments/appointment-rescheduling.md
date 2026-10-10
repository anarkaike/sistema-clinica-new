---
title: Regra · Reagendar Atendimento
subtitle: business-patterns/appointments
description: Alteração de horário de um agendamento existente, com auditoria e notificação.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Appointments](README.md) > Reagendar

# 🔁 Regra: Reagendar Atendimento (Rescheduling)

**Altera o intervalo (`start_time`/`end_time`) de um agendamento existente, normalmente movendo o status para `rescheduled`.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Entrada** | `AppointmentController@update` (PATCH) → `AppointmentRequest` |
| **Campos afetados** | `start_time`, `end_time` (e `status_lookup_id = rescheduled`) |
| **Efeito** | `AppointmentObserver@updated` → notificação "Agendamento atualizado" |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Reagendar para novo horário válido
  Dado um agendamento existente
  Quando start_time e end_time são alterados para um intervalo válido
  Então a mudança é auditada
  E o status passa a "rescheduled"
  E uma notificação de atualização é gerada

Cenário: Reagendar para intervalo inválido
  Dado um novo intervalo cujo fim é menor ou igual ao início
  Quando o reagendamento é validado
  Então a operação é rejeitada (TimeSlot exige end > start)
```

## 🔒 Regras & Invariantes

1. **Intervalo válido**: o novo horário deve respeitar `end_time > start_time` (mesma invariante do `TimeSlot`).
2. **Auditoria**: alterações em `start_time`/`end_time`/`status_lookup_id` são auditadas.
3. **Notificação**: disparada por `AppointmentObserver@updated` (mudança significativa).
4. **Isolamento por tenant** e autorização via `AppointmentPolicy`.

## 💻 Implementação

Atualmente o reagendamento ocorre pela rota de **update** do `Appointment`, alterando os campos de horário e o `status_lookup_id` para `rescheduled`. A invariante de intervalo é garantida pelo Value Object `TimeSlot` quando o fluxo passa pelo domínio.

```php
// Conceitual — validação de intervalo reutilizando o Value Object
TimeSlot::fromStrings($request->start_time, $request->end_time); // lança se end <= start
```

> [!WARNING]
> **Limitações atuais**:
> - **Sem comando dedicado**: não há `RescheduleAppointmentCommand` — o update genérico não revalida conflito de horário nem dispara o evento `AppointmentBooked`. É um ponto de extensão recomendado.
> - **Conflito de agenda**: a sobreposição com outro agendamento do mesmo profissional não é verificada automaticamente.

---

> 🔗 **Veja também**: [Agendar](appointment-scheduling.md) • [Confirmação/Comparecimento](appointment-confirmation-attendance.md) • [Agenda · Booking Flow](../../backend-patterns/agenda-booking.md)
