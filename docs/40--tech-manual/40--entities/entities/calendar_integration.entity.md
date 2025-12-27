---
title: Entidade CalendarIntegration
subtitle: Integração de Calendários
description: Documentação técnica da entidade CalendarIntegration (Google Calendar, Outlook, etc).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > CalendarIntegration

# 📅 Entidade: CalendarIntegration

**Gerencia tokens e configurações para integração com calendários externos (Google, Outlook).**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Appointment](appointment.entity.md) • [User](users.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `calendar_integrations` |
| **Model Laravel** | `App\Models\CalendarIntegration` |
| **Chave Primária** | `calendar_integration_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    CalendarIntegration }o--|| Business : "pertence"
    CalendarIntegration }o--|| BusinessUnit : "vinculado"
    CalendarIntegration }o--|| User : "gerenciado por"
    CalendarIntegration ||--o{ AppointmentIntegration : "sincroniza"
    CalendarIntegration {
        bigint calendar_integration_id PK
        bigint business_id FK
        bigint user_id FK
        string provider
        string integration_type
        text access_token
        text refresh_token
        boolean is_active
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `calendar_integration_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `business_unit_id` | `bigint` | ❌ | FK para Unidade (opcional) |
| `user_id` | `bigint` | ✅ | Usuário dono da integração |
| `integration_type` | `string` | ✅ | Tipo (ex: 'sync', 'read_only') |
| `provider` | `string` | ✅ | Provedor (ex: 'google', 'outlook') |
| `access_token` | `text` | ✅ | Token de acesso OAuth |
| `refresh_token` | `text` | ❌ | Token de atualização OAuth |
| `token_expiry` | `timestamp` | ❌ | Expiração do token |
| `calendar_id` | `string` | ❌ | ID do calendário externo |
| `last_sync_status` | `string` | ❌ | Status da última sincronização |
| `is_active` | `boolean` | ✅ | Se a integração está ativa |

## 🔒 Regras de Negócio & Policies

- **OAuth**: Tokens devem ser renovados automaticamente usando o `refresh_token` antes de expirar.
- **Escopo**: A integração pode ser por Usuário (agenda pessoal) ou por Unidade (agenda da clínica).
- **Falhas**: Se `last_sync_status` indicar falha repetida, a integração pode ser desativada automaticamente.

## 💻 Backend Implementation

- **Model**: `App\Models\CalendarIntegration`
- **Scopes**: `SyncScopes`, `TenantOwned`.
