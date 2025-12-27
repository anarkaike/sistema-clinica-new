# Entidade: BusinessUnitHour

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > BusinessUnitHour

Define o horário de funcionamento padrão de uma unidade de negócio (`BusinessUnit`).

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  BusinessUnitHour }o--|| BusinessUnit : "define horário para"

  BusinessUnitHour {
    bigint business_unit_hour_id PK
    bigint business_unit_id FK
    integer day_of_week "0=Domingo, 6=Sábado"
    time opening_time
    time closing_time
    boolean is_closed
  }
```

## 2. 📝 Regras de Negócio

*   **Dias da Semana**: Usa representação numérica padrão (0-6).
*   **Fechamento**: O flag `is_closed` indica se a unidade não abre naquele dia, ignorando os horários.
*   **Validação**: `opening_time` deve ser anterior a `closing_time`.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\BusinessUnitHour`
*   **Traits**:
    *   `SyncScopes`: Suporte a sincronização offline-first.
*   **Casts**:
    *   `is_closed`: `boolean`.
