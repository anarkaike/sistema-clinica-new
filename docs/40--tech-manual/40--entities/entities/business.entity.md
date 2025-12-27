---
title: Entidade Business
subtitle: Clínica ou Empresa (Tenant)
description: A entidade raiz do sistema multi-tenant.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Business

# 🏢 Entidade: Business

**Representa a Clínica ou Empresa contratante (Tenant). É a raiz do isolamento de dados.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Multi-Tenancy](../../20--project-architecture-patterns/backend-patterns/multi-tenancy.md) • [Plans](../../../55--tech-stack/README.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `businesses` |
| **Model Laravel** | `App\Models\Business` |
| **Chave Primária** | `business_id` |
| **Tenant Aware?** | ❌ Não (É o próprio Tenant) |
| **Auditoria?** | ✅ Sim (`created_by`, `updated_by`) |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Business ||--o{ BusinessUnit : "possui"
    Business ||--o{ Membership : "tem membros"
    Business ||--o{ Appointment : "agenda"
    Business ||--o{ Patient : "atende"
    Business {
        bigint business_id PK
        string name
        string domain
        string slug
        json colors
        json images
        timestamp created_at
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `business_id` | `bigint` | ✅ | Identificador único (PK) |
| `name` | `string` | ✅ | Razão Social ou Nome Fantasia |
| `slug` | `string` | ✅ | Identificador único na URL |
| `domain` | `string` | ❌ | Domínio personalizado (ex: clinica.com) |
| `market_vertical_id` | `bigint` | ✅ | FK para Segmento de Mercado |
| `plan_id` | `bigint` | ✅ | FK para Plano de Assinatura |
| `colors` | `json` | ❌ | Configurações de branding (Primary, Secondary) |
| `images` | `json` | ❌ | Logos e Favicons |

## 🔒 Regras de Negócio & Policies

> [!NOTE]
> As regras de autorização estão definidas em `App\Policies\BusinessPolicy`.

- **Create**: Apenas Super Admin ou via fluxo de registro.
- **Update**: Admin da Clínica (`owner`) ou Super Admin.
- **Delete**: Apenas Super Admin (Soft Delete).
- **View**: Usuários autenticados podem ver sua própria clínica.

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/businesses.php`** (Gerenciado pelo Orion)

- `GET /api/v1/businesses/{id}` - *Detalhes da Clínica*
- `PUT /api/v1/businesses/{id}` - *Atualizar configurações*

### Observers & Events
- **Observer**: `BusinessObserver` - *Gerencia criação de settings padrão*

## 🖥 Frontend Implementation

### State Management
- **Store**: `useBusinessStore` (Pinia) - Armazena a clínica atual na sessão.
- **Service**: `services/business.service.ts`
