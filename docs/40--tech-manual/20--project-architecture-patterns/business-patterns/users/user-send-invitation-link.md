---
title: Regra · Enviar Link de Convite
subtitle: business-patterns/users
description: Convite de usuário por link/e-mail — estado atual (não implementado no backend) e proposta.
author: Domain Chapter
status: draft
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Users](README.md) > Enviar Convite

# ✉️ Regra: Enviar Link de Convite

**Permitir que um administrador convide uma pessoa por e-mail/link, para que ela mesma defina a senha e ingresse no tenant.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter
>
> ![Status](https://img.shields.io/badge/Status-Não_implementado-lightgrey?style=flat-square)

---

## ⚠️ Estado Atual

> [!WARNING]
> **Não há fluxo de convite por link implementado no backend.** Uma busca por `invit*` encontra apenas **strings de UI** nos arquivos de i18n (`resources/js/i18n/messages/*.ts`) — não existem tabela de convites, token, e-mail de convite, controller ou rota correspondentes.

O **provisionamento atual** de usuários ocorre por:
1. **Criação direta** com senha definida pelo admin (`POST /api/users`), ou
2. **Silent Attach** — vincular um usuário global já existente ao tenant via novo `Membership` (ver **[Criar Usuário](user-create.md)**).

Em ambos os casos, **o admin define os dados**; a pessoa convidada não recebe um link para autoconcluir o cadastro.

## ✅ Cenários (Gherkin — alvo da implementação)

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

## 🧩 Proposta de Implementação

1. **Persistência**: tabela `user_invitations` (`email`, `business_id`, `role_id`, `token` hash, `expires_at`, `accepted_at`, `invited_by`).
2. **Envio**: Mailable de convite (ver [Integrações & Mail](../../backend-patterns/integrations-mail.md)) com link assinado (`signed` route) ou token.
3. **Aceite**: endpoint público que valida token/expiração e cria `User` (se novo) + `Membership` (`active`), reaproveitando a lógica de **Silent Attach**.
4. **Segurança**: token de uso único, expiração curta, rate limiting; auditar emissão e aceite.

---

> 🔗 **Veja também**: [Criar Usuário](user-create.md) • [Integrações & Mail](../../backend-patterns/integrations-mail.md) • [Memberships](../../database-patterns/memberships.md)
