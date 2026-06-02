---
title: Regras de Negócio · Users
subtitle: business-patterns/users
description: Regras do ciclo de vida de usuários em ambiente multi-tenant (usuário global + membership por tenant).
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Arquitetura](../../README.md) > [Business Patterns](../README.md) > Users

# 👤 Regras de Negócio · Users

**Regras que governam usuários no modelo multi-tenant: a identidade (`User`) é global, o acesso é concedido por `Membership` em cada `Business`.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 🎯 Visão Geral

Uma pessoa (identificada pelo e-mail) tem **um** `User` global e pode pertencer a vários tenants via `Membership`. O papel (`role_id`) e o estado de acesso (`status`) são **por tenant**.

```mermaid
erDiagram
    User ||--o{ Membership : "vínculos"
    Business ||--o{ Membership : "membros"
    Membership }o--|| Role : "papel"
    Membership {
        bigint user_id
        bigint business_id
        bigint business_unit_id
        bigint role_id
        string status
    }
```

**Estados de `Membership.status`**: `active`, `blocked`, `suspended` (contabilizados nas estatísticas de `UserController@index`).

## 📑 Conteúdo

| Documento | Regra |
| :--- | :--- |
| **[user-create.md](user-create.md)** | Criação/provisionamento com "Silent Attach". |
| **[user-update.md](user-update.md)** | Atualização de perfil global vs. dados do vínculo. |
| **[user-block.md](user-block.md)** | Bloqueio/suspensão de acesso (por tenant). |
| **[user-delete.md](user-delete.md)** | Remoção (soft delete) e desvínculo do tenant. |
| **[user-send-invitation-link.md](user-send-invitation-link.md)** | Convite por link (estado atual e lacunas). |

## 🤝 Convenções Locais

1. **E-mail único global** na tabela `users`; um usuário só entra **uma vez** por tenant.
2. **Não sobrescrever** dados sensíveis (e-mail/senha) de um usuário global ao vinculá-lo a um novo tenant.
3. Papel e status vivem no `Membership`, não no `User`.

---

> 🔗 **Veja também**: [Entidade Users](../../../40--entities/entities/users.entity.md) • [Memberships](../../database-patterns/memberships.md) • [Authorization](../../backend-patterns/authorization.md)
