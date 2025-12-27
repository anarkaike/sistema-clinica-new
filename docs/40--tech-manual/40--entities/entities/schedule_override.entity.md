# Entidade: ScheduleOverride

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > ScheduleOverride

Representa exceções à agenda padrão de um profissional (ex: férias, folgas, emendas de feriado ou horas extras).

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  ScheduleOverride }o--|| User : "profissional"
  ScheduleOverride }o--|| Business : "pertence"
  ScheduleOverride }o--|| BusinessUnit : "unidade (opcional)"

  ScheduleOverride {
    bigint schedule_override_id PK
    bigint business_id FK
    bigint business_unit_id FK "Nullable"
    bigint user_id FK
    datetime start_time
    datetime end_time
    string reason
    text notes
  }
```

## 2. 📝 Regras de Negócio

*   **Bloqueio de Agenda**: Períodos definidos aqui impedem agendamentos (se for folga) ou permitem (se for hora extra - lógica a definir no domínio). Atualmente usado primariamente para bloqueios/ausências.
*   **Multi-tenancy**: Protegido por `business_id` (TenantOwned).
*   **Escopo**: Pode afetar todas as unidades (se `business_unit_id` for null) ou uma específica.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\ScheduleOverride`
*   **Traits**:
    *   `TenantOwned`: Garante escopo por `business_id`.
    *   `SyncScopes`: Suporte a sincronização offline-first.
*   **Casts**:
    *   `start_time`, `end_time`: `datetime`.
