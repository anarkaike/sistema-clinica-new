# Entidade: Module (Módulos do Sistema)

> **Descrição Técnica**: Representa grandes blocos funcionais do sistema (ex: "Financeiro", "Telemedicina", "Estoque"). Usado para Feature Toggling baseado no plano contratado.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `modules` |
| **Model Laravel** | `App\Models\Module` |
| **Tenant Aware?** | ❌ Não (Global/Sistema) |
| **Soft Deletes?** | ❌ Não (Geralmente hard-coded ou fixo) |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Module }o--o{ Plan : "disponível em"
  Module {
    bigint module_id PK
    string slug "financial, telemedicine"
    string name
    string description
  }
```

## 3. Regras de Negócio

### 3.1. Feature Flags
- O frontend usa a lista de módulos ativos do `Business` atual para esconder/mostrar menus.
- O backend (`Middleware`) bloqueia rotas de módulos não contratados.

## 4. Implementação Backend

### 4.1. Verificação
```php
if (! $business->hasModule('telemedicine')) {
    abort(403, 'Módulo não contratado.');
}
```
