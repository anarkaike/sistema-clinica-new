# Entidade: SystemNotification

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > SystemNotification

Armazena notificações in-app enviadas aos usuários do sistema.

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  SystemNotification }o--|| User : "destinatário"
  SystemNotification }o--|| Business : "contexto"
  SystemNotification }o--|| Lookup : "categoria"
  SystemNotification }o--|| Lookup : "subcategoria"

  SystemNotification {
    bigint notification_id PK
    bigint business_id FK
    bigint user_id FK
    string title
    text message
    string type "info, warning, error, success"
    bigint category_lookup_id FK
    bigint subcategory_lookup_id FK
    string related_entity_type "Polimórfico"
    bigint related_entity_id "Polimórfico"
    datetime read_at
  }
```

## 2. 📝 Regras de Negócio

*   **Status de Leitura**: O campo `read_at` indica se a notificação foi visualizada.
*   **Polimorfismo**: Pode referenciar qualquer entidade do sistema via `related_entity_type` e `related_entity_id` (ex: linkar para um Agendamento específico).
*   **Multi-tenancy**: Protegido por `business_id` (TenantOwned).

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\SystemNotification`
*   **Traits**:
    *   `TenantOwned`: Garante escopo por `business_id`.
    *   `SoftDeletes`: Permite arquivamento.
    *   `SyncScopes`: Suporte a sincronização offline-first.
*   **Casts**:
    *   `read_at`: `datetime`.
