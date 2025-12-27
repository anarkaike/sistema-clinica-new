# Entidade: ServiceCategory

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > ServiceCategory

Categoriza os serviços oferecidos pela clínica (ex: "Consultas", "Exames", "Estética").

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  ServiceCategory ||--o{ Service : "agrupa"
  ServiceCategory }o--|| Business : "pertence"
  ServiceCategory }o--|| BusinessUnit : "pertence"
  ServiceCategory }o--|| MarketVertical : "segmento (opcional)"

  ServiceCategory {
    bigint service_categorie_id PK
    bigint market_vertical_id FK "Nullable"
    bigint business_id FK
    bigint business_unit_id FK
    json name "Traduzível"
    string image
    string color
    string icon
    boolean is_active
  }
```

## 2. 📝 Regras de Negócio

*   **Internacionalização**: O campo `name` é traduzível (JSON).
*   **Visualização**: Possui atributos de UI (`color`, `icon`, `image`) para exibição em catálogos e agendamento online.
*   **Multi-tenancy**: Protegido por `business_id` (TenantOwned).

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\ServiceCategory`
*   **Traits**:
    *   `HasTranslations`: Gerencia traduções do campo `name`.
    *   `TenantOwned`: Garante escopo por `business_id`.
    *   `SoftDeletes`: Permite recuperação.
    *   `SyncScopes`: Suporte a sincronização offline-first.
