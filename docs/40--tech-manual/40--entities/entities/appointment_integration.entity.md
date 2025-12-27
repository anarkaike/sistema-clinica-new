# Entidade: AppointmentIntegration

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > AppointmentIntegration

Gerencia o vínculo entre um agendamento interno (`Appointment`) e um evento em um calendário externo (Google Calendar, Outlook, etc.).

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  AppointmentIntegration }o--|| Appointment : "vinculado a"
  AppointmentIntegration }o--|| CalendarIntegration : "usa integração"
  AppointmentIntegration }o--|| Business : "pertence"
  AppointmentIntegration }o--|| BusinessUnit : "pertence"

  AppointmentIntegration {
    bigint appointment_integration_id PK
    bigint business_id FK
    bigint business_unit_id FK
    bigint appointment_id FK
    bigint calendar_integration_id FK
    string external_event_id "ID no calendário externo"
  }
```

## 2. 📝 Regras de Negócio

*   **Rastreabilidade**: Armazena o `external_event_id` para permitir atualizações e exclusões no calendário externo.
*   **Multi-tenancy**: Protegido por `business_id` (TenantOwned).
*   **Dependência**: Não existe sem um `Appointment` e uma `CalendarIntegration` válidos.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\AppointmentIntegration`
*   **Traits**:
    *   `TenantOwned`: Garante escopo por `business_id`.
    *   `SoftDeletes`: Preserva histórico de integrações.
    *   `SyncScopes`: Suporte a sincronização offline-first.
