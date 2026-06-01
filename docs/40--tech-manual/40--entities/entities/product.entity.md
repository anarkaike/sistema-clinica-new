---
title: Entidade Product
subtitle: Produtos / Estoque
description: Documentação técnica da entidade Product, representando produtos vendáveis (estoque) de cada clínica.
author: Data Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Product

# 📦 Entidade: Product

**Representa um produto vendável (item de estoque) pertencente a uma clínica — por exemplo cosméticos, suplementos ou materiais revendidos no balcão.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Autor**: Data Chapter
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Business](business.entity.md) • [Service](service.entity.md) • [Sale](sale.entity.md) • [SaleItem](sale_item.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Backend](#-backend-implementation) • [Frontend](#-frontend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `products` |
| **Model Laravel** | `App\Models\Product` |
| **Chave Primária** | `product_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Sync (offline-first)?** | ✅ Sim (Trait `SyncScopes`) |
| **Soft Deletes?** | ✅ Sim |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Product }o--|| Business : "pertence"
    Product {
        bigint product_id PK
        bigint business_id FK
        string name
        string sku
        text description
        decimal price
        boolean is_active
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `product_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant). `cascadeOnDelete` |
| `name` | `string(180)` | ✅ | Nome comercial do produto |
| `sku` | `string(80)` | ❌ | Código de estoque (único quando informado) |
| `description` | `text` | ❌ | Descrição livre |
| `price` | `decimal(12,2)` | ✅ | Preço de venda unitário (cast `decimal:2`) |
| `is_active` | `boolean` | ✅ | Indica se o produto está disponível (default `true`, indexado) |
| `created_by` / `updated_by` / `deleted_by` | `bigint` | ❌ | Auditoria de autoria (preenchidos via `ProductObserver`) |

## 🔒 Regras de Negócio & Policies

- **Isolamento por Tenant**: a trait `TenantOwned` filtra automaticamente pelo `business_id` do contexto. Produtos de uma clínica nunca aparecem para outra.
- **SKU único**: o `sku` possui índice único; ao reutilizar um SKU de produto removido (soft delete), confirme se não há conflito antes de restaurar.
- **Autoria automática**: o `ProductObserver` preenche `created_by`, `updated_by` e `deleted_by` em `creating`, `updating` e `deleting`.
- **Autorização**: governada por `App\Policies\ProductPolicy` (`viewAny`, `view`, `create`, `update`, `delete`), registrada via `ProductServiceProvider`/`AuthServiceProvider`.

## 💻 Backend Implementation

### Model & Traits
```php
// app/Models/Product.php
class Product extends Model
{
    use HasFactory;
    use TenantOwned;   // escopo automático por business_id
    use SoftDeletes;
    use SyncScopes;    // suporte a sincronização offline-first (changedSince, etc.)

    protected $primaryKey = 'product_id';

    protected $fillable = [
        'business_id', 'name', 'sku', 'description',
        'price', 'is_active', 'created_by', 'updated_by', 'deleted_by',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function business()
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
}
```

### Controller & Routes
**`routes/generated/products.php`** — controlador baseado em Laravel Orion (`ResourceController`) com o trait `SyncableController`.

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/v1/products` | Listagem com paginação, busca e filtros |
| `POST` | `/api/v1/products` | Criar produto |
| `GET` | `/api/v1/products/{product}` | Detalhe |
| `PATCH/PUT` | `/api/v1/products/{product}` | Atualizar |
| `DELETE` | `/api/v1/products/{product}` | Remover (soft delete) |
| `GET` | `/api/v1/products/sync` | Sincronização delta (offline-first) |

- **Middleware**: `throttle:api`, `auth:sanctum`.
- **Searchable/Filterable**: `business_id`, `name`, `sku`, `description`, `price`, `is_active`, campos de auditoria.
- **Exposed scopes**: `forBusiness`, `changedSince`, `excludeIds`, `onlyDeleted`.
- **Validação**: `App\Http\Requests\ProductRequest`.
- **Serialização**: `App\Http\Resources\ProductResource` / `ProductCollection`.

### Observers
- **`ProductObserver`**: preenche colunas de autoria (`created_by`/`updated_by`/`deleted_by`).

## 🖥 Frontend Implementation

### Types
```typescript
export interface Product {
    product_id: number;
    business_id: number;
    name: string;
    sku: string | null;
    description: string | null;
    price: string;        // decimal serializado
    is_active: boolean;
}
```

### Padrões aplicáveis
- Listagem segue o **[Catalog Pattern](../../20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)** e o cliente HTTP com cache (**[TanStack Query](../../20--project-architecture-patterns/frontend-patterns/tanstack-query.md)**).
- O endpoint `/products/sync` integra a estratégia **[Sync Endpoints](../../20--project-architecture-patterns/backend-patterns/sync-endpoints.md)** (offline-first).

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Data Chapter | Criação da ficha (gap de documentação identificado na auditoria). |
