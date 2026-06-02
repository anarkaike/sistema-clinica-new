---
title: Regra · Atualizar Usuário
subtitle: business-patterns/users
description: Atualização de dados de perfil global versus dados do vínculo (membership) por tenant.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Users](README.md) > Atualizar

# ✏️ Regra: Atualizar Usuário

**Distingue a atualização do perfil global do `User` da atualização do vínculo (`Membership`) com o tenant atual.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Endpoint** | `PATCH/PUT /api/users/{user}` (Orion) |
| **Controller** | `App\Http\Controllers\Api\UserController` |
| **Service** | `App\Services\UserService` |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Atualizar perfil global
  Dado um usuário existente
  Quando full_name/phone/avatar_url são alterados
  Então o registro global em users é atualizado

Cenário: Alterar papel no tenant
  Dado um membership do usuário no tenant atual
  Quando role_id é alterado
  Então o papel passa a valer apenas naquele tenant

Cenário: Tentar trocar e-mail/senha em "attach"
  Dado um usuário já existente sendo vinculado a um novo tenant
  Quando o payload traz nome/senha
  Então dados globais sensíveis NÃO são sobrescritos (apenas enriquecimento opcional)
```

## 🔒 Regras & Invariantes

1. **Separação de escopos**:
   - Campos **globais** (perfil): `full_name`, `cpf`, `phone`, `birth_date`, `avatar_url`.
   - Campos **do vínculo** (por tenant): `role_id`, `status` — vivem no `Membership`.
2. **Enriquecimento seguro**: no "Silent Attach", campos opcionais de perfil só são atualizados quando enviados e não vazios; **e-mail e senha não são alterados** sem consentimento explícito (ver [Criar Usuário](user-create.md)).
3. **Isolamento por tenant**: `User` usa `TenantOwned`; alterações de vínculo restritas ao `business_id` do contexto.
4. **Autorização**: via policies/papéis (ver [Authorization](../../backend-patterns/authorization.md)).

## 💻 Implementação

A atualização de perfil passa pelo recurso Orion de `users`. A troca de papel/estado de acesso é feita no `Membership` correspondente (não no `User`). O enriquecimento opcional de perfil é tratado em `UserController@store` (cenário de attach) e nas rotas de update.

> [!NOTE]
> Como o `User` é global, alterar o perfil reflete em **todos** os tenants em que a pessoa participa. Dados específicos por clínica devem ficar no `Membership` ou em entidades de perfil dedicadas (ex.: [UserProfessional](../../../40--entities/entities/user_professional.entity.md), [UserPatient](../../../40--entities/entities/patient.entity.md)).

---

> 🔗 **Veja também**: [Criar](user-create.md) • [Bloquear](user-block.md) • [Memberships](../../database-patterns/memberships.md)
