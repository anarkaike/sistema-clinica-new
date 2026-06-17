---
title: Regra · Remover Usuário
subtitle: business-patterns/users
description: Remoção (soft delete) de usuário e desvínculo do tenant em ambiente multi-tenant.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Users](README.md) > Remover

# 🗑️ Regra: Remover Usuário

**Remove o acesso de um usuário. Em ambiente multi-tenant, "remover" normalmente significa desvincular do tenant (membership), preservando a identidade global quando o usuário participa de outros tenants.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Endpoint** | `DELETE /api/users/{user}` (Orion) |
| **Global** | `User` usa `SoftDeletes` (`deleted_at`) |
| **Por tenant** | Remoção do `Membership` correspondente |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Remover usuário de um tenant
  Dado um usuário com membership no tenant atual
  Quando ele é removido do tenant
  Então o membership é removido/desativado
  E o User global permanece se houver outros vínculos

Cenário: Soft delete global
  Dado um usuário
  Quando o registro User é removido
  Então deleted_at é preenchido (registro preservado para auditoria/sync)
```

## 🔒 Regras & Invariantes

1. **Soft delete**: o `User` nunca é apagado fisicamente — `SoftDeletes` mantém histórico e suporta sincronização (tombstone — ver [Soft Deletes](../../database-patterns/soft-deletes.md)).
2. **Desvínculo ≠ exclusão global**: como a identidade é global, remover de um tenant deve atuar no `Membership`, não no `User`, quando há múltiplos vínculos.
3. **Isolamento por tenant**: `User` usa `TenantOwned`; a operação respeita o `business_id` do contexto.
4. **Autorização**: requer permissão administrativa.

## 💻 Implementação

A remoção segue o recurso Orion de `users` (soft delete). A semântica recomendada de "remover do tenant" é remover/desativar o `Membership` do `business_id` atual — preservando o `User` global e seus demais vínculos.

> [!WARNING]
> **Ponto de atenção**: a distinção entre "remover do tenant" (desvincular membership) e "excluir globalmente" (soft delete do User) deve ser explícita na UI/endpoint para evitar remover indevidamente um usuário que pertence a outras clínicas. Alternativa menos destrutiva: ver [Bloquear/Suspender](user-block.md).

---

> 🔗 **Veja também**: [Bloquear](user-block.md) • [Criar](user-create.md) • [Soft Deletes](../../database-patterns/soft-deletes.md)
