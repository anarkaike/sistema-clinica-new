---
title: Regra · Bloquear/Suspender Usuário
subtitle: business-patterns/users
description: Restrição de acesso de um usuário em um tenant via status do membership.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Users](README.md) > Bloquear

# 🔒 Regra: Bloquear/Suspender Usuário

**Restringe o acesso de um usuário a um tenant específico alterando o `status` do seu `Membership`, sem afetar a identidade global nem o acesso a outros tenants.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Mecanismo** | `Membership.status` → `blocked` ou `suspended` |
| **Escopo** | Por tenant (`business_id`) — **não** é global |
| **Reativação** | `Membership.status` → `active` |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Bloquear usuário no tenant
  Dado um membership "active" no tenant atual
  Quando o status muda para "blocked"
  Então o usuário perde acesso àquele tenant
  E continua acessando outros tenants onde tem membership ativo

Cenário: Suspensão temporária
  Dado um membership "active"
  Quando o status muda para "suspended"
  Então o acesso é temporariamente interrompido até reativação

Cenário: Reativar
  Dado um membership "blocked"/"suspended"
  Quando o status volta para "active"
  Então o acesso é restaurado
```

## 🔒 Regras & Invariantes

1. **Bloqueio é por vínculo**: altera `Membership`, nunca remove o `User` global.
2. **Estados válidos**: `active`, `blocked`, `suspended` (consistentes com as estatísticas de `UserController@index`).
3. **Isolamento**: a ação só afeta o `business_id` do contexto.
4. **Autorização**: requer permissão administrativa no tenant.

## 💻 Implementação

As contagens por estado já são expostas na listagem:

```php
// app/Http/Controllers/Api/UserController.php (index stats)
$blockedCount = (clone $query)->whereHas('memberships', fn ($q) =>
    $q->where('business_id', $businessId)->where('status', 'blocked'))->count();

$suspendedCount = (clone $query)->whereHas('memberships', fn ($q) =>
    $q->where('business_id', $businessId)->where('status', 'suspended'))->count();
```

O bloqueio efetivo é a atualização de `Membership.status` para `blocked`/`suspended`.

> [!NOTE]
> **Reforço sugerido**: garantir que o middleware de autenticação/contexto negue acesso quando o membership do tenant não estiver `active` (centraliza a regra e evita checagens espalhadas). Relaciona-se com [Bloqueio por Pagamento](../businesses/business-block-by-payment.md).

---

> 🔗 **Veja também**: [Remover](user-delete.md) • [Memberships](../../database-patterns/memberships.md) • [Bloqueio por Pagamento](../businesses/business-block-by-payment.md)
