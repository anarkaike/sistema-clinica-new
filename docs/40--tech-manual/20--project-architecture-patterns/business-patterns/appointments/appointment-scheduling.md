---
title: Regra · Agendar Atendimento
subtitle: business-patterns/appointments
description: Reserva de um novo agendamento com consumo opcional de crédito (SaleItem) e disparo de eventos de domínio.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Appointments](README.md) > Agendar

# 📅 Regra: Agendar Atendimento (Scheduling)

**Cria um `Appointment` para um paciente, profissional, serviço e intervalo de tempo, opcionalmente consumindo um crédito de pacote (`SaleItem`), tudo dentro de uma transação.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Entrada** | `AppointmentController@store` → `AppointmentRequest` (validado) |
| **Comando** | `App\Application\Agenda\Commands\BookAppointmentCommand` |
| **Handler** | `App\Application\Agenda\Handlers\BookAppointmentHandler` |
| **Value Object** | `App\Domain\Agenda\ValueObjects\TimeSlot` |
| **Eventos** | `AppointmentBooked`, `ModelChanged` |
| **Status inicial** | `appointment_status = pending` (quando não informado) |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Agendamento simples
  Dado um paciente, profissional, serviço e um intervalo válido
  Quando o agendamento é criado
  Então um Appointment é persistido com status "pending"
  E o evento AppointmentBooked é disparado
  E uma notificação "Agendamento criado" é gerada

Cenário: Agendamento consumindo crédito de pacote
  Dado um SaleItem disponível para o paciente
  Quando o agendamento é criado com sale_item_id
  Então o SaleItem é reservado e marcado como consumido na mesma transação
  E o Appointment é vinculado ao SaleItem

Cenário: Intervalo inválido
  Dado um horário cujo fim é menor ou igual ao início
  Quando o TimeSlot é construído
  Então uma InvalidArgumentException é lançada
```

## 🔒 Regras & Invariantes

1. **Intervalo válido**: `TimeSlot` exige `end_time > start_time` (lança `InvalidArgumentException`).
2. **Atomicidade**: persistência do `Appointment` + consumo do `SaleItem` ocorrem dentro de `DB::transaction`.
3. **Consumo de crédito (opcional)**: se `sale_item_id` for informado, `SaleItemConsumptionService::reserveSaleItem()` valida disponibilidade/posse (paciente + tenant) e `markConsumed()` registra o consumo.
4. **Isolamento por tenant**: `business_id` é obrigatório; `Appointment` usa `TenantOwned`.
5. **Auditoria**: `user_id`, `status_lookup_id`, `start_time`, `end_time`, `service_start_time`, `service_end_time` são auditados.
6. **Idempotência de efeitos colaterais**: o handler dispara eventos apenas após o commit (`dispatchEvents`).

## 💻 Implementação

```php
// AppointmentController@store → BookAppointmentCommand → BookAppointmentHandler::handle()
$payload   = $command->data->toPayload();
$saleItem  = $command->data->saleItemId
    ? $this->saleItemConsumption->reserveSaleItem($command->data->saleItemId, $userPatientId, $businessId)
    : null;

$appointment = DB::transaction(function () use ($payload, $saleItem) {
    $appointment = $this->appointments->create($payload);     // AppointmentRepositoryInterface
    if ($saleItem) {
        $this->saleItemConsumption->markConsumed($saleItem, now());
    }
    return $appointment;
});

$this->events->dispatch(new AppointmentBooked($appointment));
$this->events->dispatch(new ModelChanged(Appointment::class, 'created', $appointment));
```

**Efeitos pós-commit:**
- `HandleAppointmentBooked` (listener `ShouldQueue`) → `NotificationService::notifyAppointmentCreated()`.
- `ModelChanged` → replicação offline-first (ver [Sync Endpoints](../../backend-patterns/sync-endpoints.md)).
- `AppointmentObserver@created` também gera notificação (atenção a duplicidade — ver nota).

> [!NOTE]
> **Ponto de atenção**: tanto `HandleAppointmentBooked` quanto `AppointmentObserver@created` chamam `notifyAppointmentCreated`. Confirme a estratégia de deduplicação antes de adicionar novos canais.

### Detecção de conflito de horário

O `BookAppointmentHandler` valida sobreposição **dentro da transação**, antes de criar: se houver outro agendamento **ativo** do mesmo profissional (`user_id`) no mesmo tenant cujo intervalo se sobrepõe, lança `App\Domain\Agenda\Exceptions\AppointmentConflictException` (HTTP **409 Conflict**).

- **Overlap**: `start_time_existente < novo_end` **E** `end_time_existente > novo_start` (slots adjacentes não conflitam).
- **Ignora** agendamentos cancelados/`no_show` e soft-deletados (`AppointmentRepository::hasConflict()`).
- **Profissionais diferentes** podem ter o mesmo horário.

> [!NOTE]
> O caminho de **reagendamento** (update genérico) ainda não revalida conflito — ver [Reagendar](appointment-rescheduling.md). Reaproveitar `hasConflict(..., ignoreAppointmentId)` ao mover horários é o próximo passo.

---

> 🔗 **Veja também**: [Agenda · Booking Flow](../../backend-patterns/agenda-booking.md) • [Reagendar](appointment-rescheduling.md) • [Cancelar](appointment-cancellation.md)
