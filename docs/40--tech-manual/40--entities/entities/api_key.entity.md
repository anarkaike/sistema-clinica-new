---
title: Entidade ApiKey
subtitle: Chaves de API
description: Documentação técnica da entidade ApiKey, responsável pelo acesso programático à API.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > ApiKey

# 🔑 Entidade: ApiKey

**Gerencia chaves de acesso para integração via API.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Business](business.entity.md) • [Authorization](../20--project-architecture-patterns/backend-patterns/authorization.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `api_keys` |
| **Model Laravel** | `App\Models\ApiKey` |
| **Chave Primária** | `api_key_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    ApiKey }o--|| Business : "pertence"
    ApiKey {
        bigint api_key_id PK
        bigint business_id FK
        string name
        string secret_hash
        string last_four
        json scopes
        timestamp last_used_at
        timestamp expires_at
        timestamp revoked_at
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `api_key_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `name` | `string` | ✅ | Nome descritivo da chave |
| `secret_hash` | `string` | ✅ | Hash da chave secreta (criptografado) |
| `last_four` | `string` | ✅ | Últimos 4 dígitos para identificação |
| `scopes` | `json` | ❌ | Permissões específicas (array) |
| `last_used_at` | `timestamp` | ❌ | Data do último uso |
| `expires_at` | `timestamp` | ❌ | Data de expiração |
| `revoked_at` | `timestamp` | ❌ | Data de revogação |

## 🔒 Regras de Negócio & Policies

- **Criptografia**: O segredo (`plain_secret`) só é exibido na criação. No banco, salva-se apenas o `secret_hash` e `last_four`.
- **Escopos**: As permissões são definidas no campo `scopes` e validadas via Middleware/Policy.
- **Revogação**: Uma chave revogada (`revoked_at != null`) não pode ser utilizada.

## 💻 Backend Implementation

### Métodos Especiais

- `getDecryptedSecretAttribute()`: Tenta descriptografar o hash (se possível).

### Laravel Orion Configuration

- **Sync Endpoint**: Suporta sincronização delta (Trait `SyncScopes`).
