# Entidade: Module (Módulos do Sistema)

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > Module

Representa grandes blocos funcionais do sistema (ex: "Financeiro", "Telemedicina", "Estoque"). Usado para Feature Toggling baseado no plano contratado.

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  Module }o--o{ Plan : "disponível em"
  Module ||--o{ PlanModule : "vinculado via"

  Module {
    bigint module_id PK
    string module_key "Ex: financial, telemedicine"
    string module_name
    string description
  }
```

## 2. 📝 Regras de Negócio

*   **Feature Flags**: O frontend usa a lista de módulos ativos do `Business` atual para esconder/mostrar menus.
*   **Controle de Acesso**: O backend (`Middleware`) bloqueia rotas de módulos não contratados.
*   **Gestão**: Módulos são gerenciados administrativamente, não pelos inquilinos.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\Module`
*   **Traits**:
    *   `SoftDeletes`: Permite inativar módulos sem perder histórico.
*   **Relacionamentos**:
    *   `plans()`: BelongsToMany via `plan_modules`.
