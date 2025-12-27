# Entidade: Permission (Permissões)

> **Descrição Técnica**: A menor unidade de controle de acesso (ex: `appointments.create`, `financial.view`). As permissões são atribuídas a `Roles`, que por sua vez são atribuídos a usuários em clínicas.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `permissions` |
| **Model Laravel** | `App\Models\Permission` |
| **Tenant Aware?** | ❌ Não (Global) |
| **Soft Deletes?** | ❌ Não |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Permission }o--o{ Role : "compõe"
  Permission {
    bigint permission_id PK
    string name "appointments.view"
    string guard_name "web/api"
    string group "agendamento"
  }
```

## 3. Regras de Negócio

### 3.1. Naming Convention
- Formato: `recurso.ação` (ex: `patients.delete`).
- Uso de `spatie/laravel-permission` como base.

### 3.2. Cache
- As permissões são cacheadas agressivamente para evitar hits no banco a cada request. O cache é limpo ao alterar Roles.

## 4. Implementação Backend

### 4.1. Gate Check
```php
// No Controller ou Policy
$this->authorize('appointments.create');
// Ou
if ($user->can('appointments.create')) { ... }
```
