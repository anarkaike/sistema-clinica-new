---
title: Regra · Criar Business (Onboarding)
subtitle: business-patterns/businesses
description: Onboarding de um novo tenant — cria Business, unidade matriz, usuário admin e membership, de forma transacional.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Businesses](README.md) > Criar

# 🏢 Regra: Criar Business (Onboarding)

**Registra um novo tenant a partir de um único payload, criando de forma atômica: o `Business`, sua unidade matriz, o usuário administrador e o vínculo (`Membership`).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Endpoint** | `POST /v1/auth/register-business` (e `POST /register/business`) |
| **Controller** | `App\Http\Controllers\Auth\BusinessRegistrationController@store` |
| **Service** | `App\Services\BusinessRegistrationService::register()` |
| **Cria** | `Business` + `BusinessUnit` + `User` (admin) + `Membership` |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Onboarding completo
  Dado um payload com dados de business, unit e user
  Quando register-business é chamado
  Então um Business é criado
  E uma BusinessUnit "Matriz" é criada e vinculada
  E um User admin é criado
  E um Membership (role=admin, status=active) liga user↔business↔unit

Cenário: plan_id inválido
  Dado um plan_id que não existe na tabela plans
  Quando o registro é processado
  Então uma InvalidArgumentException é lançada e nada é persistido

Cenário: Business criado por API direta (sem unidade)
  Dado um Business criado diretamente (Orion) sem unidades
  Quando o evento "created" dispara
  Então o BusinessObserver cria uma "Unidade Principal" padrão
```

## 🔒 Regras & Invariantes

1. **Atomicidade**: tudo ocorre em `DB::transaction` — com *guard* para não abrir transação aninhada (limitação do SQLite usado em testes).
2. **`plan_id` validado**: se informado, deve existir em `plans`; caso contrário aborta.
3. **Market vertical**: usa o informado ou o primeiro disponível; cria um padrão (`healthcare`) se a tabela estiver vazia.
4. **Slug**: derivado de `Str::slug(name)` quando não informado.
5. **Admin garantido**: o role `admin` é criado on-the-fly se não existir; o `Membership` inicial tem `status = active`.
6. **Unidade sempre presente**: o `BusinessObserver@created` cria uma "Unidade Principal" caso o Business nasça sem unidades (ex.: via Orion).

## 💻 Implementação

```php
// BusinessRegistrationService::register() (resumo)
return DB::transaction(function () use ($payload) {
    $business = Business::create([...]);                 // name, plan_id, slug, colors, images
    $unit     = BusinessUnit::create([...]);             // "Matriz" / timezone / currency
    $user     = User::create([...]);                     // admin (password hashed)
    Membership::forceCreate([
        'user_id' => $user->id, 'business_id' => $business->getKey(),
        'business_unit_id' => $unit->getKey(),
        'role_id' => $adminRole->getKey(), 'status' => 'active',
    ]);
});
```

> [!NOTE]
> O service contém vários `Log::info` de depuração de transação/IDs — candidatos a limpeza/rebaixamento para `debug` em hardening futuro.

---

> 🔗 **Veja também**: [Atualizar](business-update.md) • [Memberships](../../database-patterns/memberships.md) • [Entidade Business](../../../40--entities/entities/business.entity.md)
