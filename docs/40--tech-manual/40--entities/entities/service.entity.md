---
title: Entidade Service
subtitle: Serviços e Procedimentos
description: Documentação técnica da entidade Service, representando os procedimentos oferecidos pela clínica.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Service

# 🩺 Entidade: Service

**Representa um serviço, procedimento ou consulta oferecido pela clínica.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Appointment](appointment.entity.md) • [ServiceCategory](service-category.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `services` |
| **Model Laravel** | `App\Models\Service` |
| **Chave Primária** | `service_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Service }o--|| Business : "pertence"
    Service }o--|| ServiceCategory : "categorizado em"
    Service ||--o{ Appointment : "é agendado"
    Service ||--o{ ProfessionalService : "realizado por"
    Service {
        bigint service_id PK
        bigint business_id FK
        bigint service_category_id FK
        string name
        decimal price
        integer duration_minutes
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `service_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `service_category_id` | `bigint` | ❌ | Categoria do serviço |
| `name` | `string` | ✅ | Nome do procedimento |
| `description` | `text` | ❌ | Detalhes do procedimento |
| `price` | `decimal` | ✅ | Preço padrão (pode ser sobrescrito) |
| `duration_minutes` | `integer` | ✅ | Duração padrão em minutos |
| `is_active` | `boolean` | ✅ | Se está disponível para agendamento |

## 🔒 Regras de Negócio & Policies

- **Vínculo Profissional**: Um serviço só pode ser agendado com um profissional se houver vínculo na tabela `professional_services`.
- **Preço**: O preço definido aqui é a base, mas pode variar por convênio ou profissional.

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/services.php`**

- `GET /api/v1/services` - *Catálogo de serviços*
- `POST /api/v1/services` - *Criar serviço*

### Laravel Orion Configuration
**`App\Http\Controllers\Api\ServiceController`**

- **Searchable Fields**: `name`, `description` (via `searchableBy`)
- **Scopes**: Aplica filtros de tenant automaticamente via `ResourceController`.
- **Sync Endpoint**: Suporta sincronização delta retornando `{ changed, deleted, serverTime }`.

### Componentes
- `ServiceSelect.vue`: Dropdown com busca e categorização.
- `ServiceDurationInput.vue`: Helper para selecionar horas/minutos.
