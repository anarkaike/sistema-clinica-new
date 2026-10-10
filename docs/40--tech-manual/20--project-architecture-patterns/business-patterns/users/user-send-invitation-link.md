---
title: Regra · Enviar Link de Convite
subtitle: business-patterns/users
description: Convite de usuário por link/e-mail — tabela, token, e-mail e aceite que cria User + Membership.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Users](README.md) > Enviar Convite

# ✉️ Regra: Enviar Link de Convite

**Permitir que um administrador convide uma pessoa por e-mail/link, para que ela mesma defina a senha e ingresse no tenant.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter
>
> ![Status](https://img.shields.io/badge/Status-Implementado-success?style=flat-square)

---

## 📋 Implementação

| Atributo | Valor |
| :--- | :--- |
| **Tabela** | `user_invitations` (`invitation_id`, `business_id`, `business_unit_id`, `role_id`, `email`, `token` (sha256), `status`, `expires_at`, `accepted_at`, `invited_by`) |
| **Model** | `App\Models\UserInvitation` (`TenantOwned`; `generateToken()`/`hashToken()`, `isPending()`, `markAccepted()`) |
| **Controller** | `App\Http\Controllers\Api\InvitationController` (`store`, `accept`) |
| **E-mail** | `App\Mail\UserInvitationMail` + view `emails/invitation.blade.php` |
| **Rotas** | `POST /api/v1/invitations` (auth) · `POST /api/v1/invitations/{token}/accept` (público, throttle) |
| **TTL** | 72h (constante no controller) |

### Fluxo
1. **Criar** (`store`, autenticado): valida `email`/`role_id`; resolve `business_id` do [TenantContext](../../backend-patterns/multi-tenancy.md); recusa se já for membro; gera token (**guarda só o hash** sha256), cria o convite `pending` e envia o e-mail com link `…/convite/{token}`.
2. **Aceitar** (`accept`, público): valida token (pendente + não expirado) e `name`/`password` (confirmados); numa transação, cria o `User` se novo (senha hash) e o `Membership` (`status active`) — reaproveitando o **Silent Attach** ([Criar Usuário](user-create.md)) — e marca o convite como `accepted`.

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Convidar por e-mail
  Dado um admin no tenant
  Quando ele convida um e-mail ainda não cadastrado
  Então um convite com token expira-vel é criado
  E um e-mail com link de aceite é enviado

Cenário: Aceitar convite
  Dado um convite válido (não expirado)
  Quando o convidado abre o link e define a senha
  Então um User (se novo) e um Membership (status active) são criados

Cenário: Convite expirado
  Dado um convite cujo prazo passou
  Quando o link é aberto
  Então o aceite é recusado e um novo convite pode ser solicitado
```

## 🔒 Segurança & Limitações

- **Token nunca em claro no banco**: persistimos apenas `sha256(token)`; o valor em claro só vai no link do e-mail.
- **Expiração**: 72h (constante `InvitationController::TTL_HOURS`); `accept` recusa convites expirados/não-pendentes (422).
- **Rate limiting**: o aceite usa `throttle:login`.
- **Não duplica vínculo**: `store` recusa e-mail já membro; `accept` não recria `Membership` existente.

> [!NOTE]
> Pendências (próximos passos): página de frontend em `/convite/{token}` (o link já aponta para lá); auditar emissão/aceite via [Telemetria](../../backend-patterns/telemetry-insights.md); permitir reenvio/revogação explícita do convite (`status` já suporta `revoked`).

---

> 🔗 **Veja também**: [Criar Usuário](user-create.md) • [Integrações & Mail](../../backend-patterns/integrations-mail.md) • [Memberships](../../database-patterns/memberships.md)
