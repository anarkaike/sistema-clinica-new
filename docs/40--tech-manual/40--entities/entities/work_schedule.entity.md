# Entidade: Work Schedule (Escala de Trabalho)

> **Descrição Técnica**: Define os horários em que um profissional (`UserProfessional`) está disponível para atender em uma determinada `BusinessUnit`. Inclui a escala regular e exceções (feriados, folgas).

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `user_work_schedules`, `schedule_overrides` |
| **Models** | `UserWorkSchedule`, `ScheduleOverride` |
| **Tenant Aware?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  UserWorkSchedule }o--|| UserProfessional : "pertence"
  UserWorkSchedule }o--|| BusinessUnit : "local"
  ScheduleOverride }o--|| UserProfessional : "afeta"
  
  UserWorkSchedule {
    bigint id PK
    integer day_of_week "0=Dom, 6=Sab"
    time start_time
    time end_time
    time break_start
    time break_end
  }

  ScheduleOverride {
    bigint id PK
    date date
    boolean is_working_day
    time start_time "se override parcial"
    time end_time
    string reason "Férias, Médico"
  }
```

## 3. Regras de Negócio

### 3.1. Prioridade
1. **ScheduleOverride**: Se existir um override para a data, ele vence.
2. **UserWorkSchedule**: Se não houver override, usa a escala semanal recorrente.
3. **BusinessUnitHour**: O horário do profissional deve estar contido no horário de funcionamento da unidade.

### 3.2. Conflitos
- O sistema impede a criação de agendamentos (`Appointment`) fora desses horários, exceto com permissão de override manual.

## 4. Algoritmo de Disponibilidade
- Ao buscar "slots livres", o backend cruza:
  `(WorkSchedule - Breaks - AppointmentsExistentes) INTERSECT (BusinessUnitHours)`
