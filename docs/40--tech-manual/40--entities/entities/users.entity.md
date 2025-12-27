---
title: Entidade Users
subtitle: Usuários e Acessos
description: Documentação técnica da entidade Users e sua relação com Businesses.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Users

# 👤 Entidade: Users

**Representa usuários do sistema (operadores, médicos, recepcionistas, administradores).**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Memberships](../../20--project-architecture-patterns/database-patterns/memberships.md) • [Authentication](../../20--project-architecture-patterns/backend-patterns/authorization.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `users` |
| **Model Laravel** | `App\Models\User` |
| **Chave Primária** | `id` |
| **Tenant Aware?** | ❌ Não (Global, vinculado via Membership) |
| **Auditoria?** | ✅ Sim (`created_by`, `updated_by`) |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    User ||--o{ Membership : "possui acessos"
    User ||--o{ UserPatient : "perfil paciente"
    User ||--o{ UserProfessional : "perfil profissional"
    Membership }o--|| Business : "acessa"
    User {
        bigint id PK
        string name
        string email
        string password
        string cpf
        string phone
        timestamp created_at
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | `bigint` | ✅ | Identificador único (PK) |
| `name` | `string` | ✅ | Nome de exibição (username) |
| `full_name` | `string` | ✅ | Nome completo real |
| `email` | `string` | ✅ | E-mail de login (Único) |
| `cpf` | `string` | ❌ | Documento Federal |
| `phone` | `string` | ❌ | Telefone principal |
| `avatar_url` | `string` | ❌ | URL da foto de perfil |
| `is_active` | `boolean` | ✅ | Bloqueio de acesso global |

> [!CAUTION]
> **CRÍTICO**: A tabela `users` **NÃO possui** a coluna `business_id` diretamente. O relacionamento com `business`, `business_unit` e `role` é feito **EXCLUSIVAMENTE** através da tabela `memberships`.

## 🔒 Regras de Negócio & Policies

- **Create**: Aberto (Registro) ou via Convite (Invite).
- **Scope**: `forBusiness($id)` filtra usuários que têm membership na clínica.
- **Sync**: Suporta sincronização offline via `SyncScopes`.

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/users.php`**

- `GET /api/v1/users` - *Listagem (Global ou Contextual)*
- `GET /api/v1/users/me` - *Dados do usuário logado*

### Relações Chave
- `memberships()`: Acessos do usuário.
- `userPatients()`: Se o usuário for um paciente.
- `userProfessionals()`: Se o usuário for um médico/profissional.

## 🖥 Frontend Implementation

### State Management
- **Store**: `useAuthStore` (Pinia) - Usuário logado.
- **Service**: `services/users.service.ts`
