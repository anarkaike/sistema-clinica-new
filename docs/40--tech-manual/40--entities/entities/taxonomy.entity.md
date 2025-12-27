# Entidade: Taxonomy (Categorias e Classificações)

> **Descrição Técnica**: Sistema flexível de categorização para Serviços e Produtos. Permite criar hierarquias (ex: "Consultas > Presenciais", "Exames > Sangue").

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `taxonomies`, `service_categories` |
| **Models** | `Taxonomy`, `ServiceCategory` |
| **Tenant Aware?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Taxonomy ||--o{ ServiceCategory : "define tipo"
  ServiceCategory ||--o{ Service : "agrupa"
  
  Taxonomy {
    bigint id PK
    string name "Tipo de Serviço, Grupo de Produto"
    string slug
    boolean is_system "se true, usuário não apaga"
  }

  ServiceCategory {
    bigint id PK
    bigint taxonomy_id FK
    bigint parent_id FK "Auto-relacionamento"
    string name
    string color
  }
```

## 3. Regras de Negócio

### 3.1. Flexibilidade
- Permite que a clínica crie suas próprias árvores de categorias para organizar o catálogo no agendamento online ou relatórios financeiros.

### 3.2. Cores
- Categorias frequentemente têm cores associadas para facilitar a visualização no calendário (`FullCalendar`).

## 4. Implementação Frontend
- Componentes como `<CategoryTreeSelect>` ou `<Cascader>` são usados para selecionar categorias aninhadas.
