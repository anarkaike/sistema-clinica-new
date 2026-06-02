---
title: Regra · Bloqueio por Pagamento
subtitle: business-patterns/businesses
description: Suspensão de acesso de um tenant por inadimplência — estado atual (building blocks) e lacunas de implementação.
author: Domain Chapter
status: draft
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Businesses](README.md) > Bloqueio por Pagamento

# 🔒 Regra: Bloqueio por Pagamento (Inadimplência)

**Quando a assinatura de um tenant deixa de estar em dia, o acesso deve ser restringido até a regularização.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter
>
> ![Status](https://img.shields.io/badge/Status-Parcial-orange?style=flat-square)

---

## 📋 Definição (intenção de negócio)

| Atributo | Valor |
| :--- | :--- |
| **Gatilho** | Assinatura `mercadopago_subscriptions` deixa de estar `authorized` (vira `paused`/`cancelled`) ou fatura vencida |
| **Efeito desejado** | Restringir acesso operacional do tenant até regularizar |
| **Estado atual** | ⚠️ **Parcialmente suportado** — ver lacunas |

## ✅ Cenários (Gherkin — alvo)

```gherkin
Cenário: Assinatura cancelada bloqueia o tenant
  Dado um Business cuja assinatura passou a "cancelled"
  Quando o usuário tenta acessar funcionalidades pagas
  Então o acesso é bloqueado com mensagem de regularização

Cenário: Regularização reativa o acesso
  Dado um Business previamente bloqueado
  Quando a assinatura volta a "authorized"
  Então o acesso é restaurado
```

## 🧩 Building blocks existentes

Os componentes para implementar a regra **já existem**, mas ainda **não estão orquestrados** num fluxo de bloqueio automático:

| Peça | Onde | Papel |
| :--- | :--- | :--- |
| `mercadopago_subscriptions.status` | [MercadoPagoSubscription](../../../40--entities/entities/mercadopago_subscription.entity.md) | `authorized` / `paused` / `cancelled` / `pending` |
| Webhook de assinatura | [Integração Mercado Pago](../../../50--integrations/mercadopago.md) | Atualiza o status da assinatura |
| `Membership.status` | `App\Models\Membership` | `active` / `blocked` / `suspended` (contado em `UserController`) |

## 🚧 Lacunas (a implementar)

> [!WARNING]
> **Não há, hoje, bloqueio automático por pagamento no nível de `Business`**:
> - A tabela `businesses` **não** possui coluna de status/bloqueio.
> - Não existe listener/observer que reaja a `subscription.cancelled`/`paused` para suspender o tenant ou seus memberships.
> - O bloqueio efetivo hoje é manual, via `Membership.status = 'blocked'/'suspended'` (sem ligação automática com a assinatura).

**Proposta de implementação** (quando priorizado):
1. Reagir ao webhook de assinatura (`MercadoPagoWebhookHandler::handleSubscription`) emitindo um evento de domínio (ex.: `SubscriptionLapsed`).
2. Listener aplica política de bloqueio (ex.: marcar memberships como `suspended` ou adicionar `blocked_at` ao Business via migration).
3. Middleware de acesso verifica o estado e responde com erro orientado à regularização (ver [Error Handling](../../backend-patterns/error-handling.md)).

---

> 🔗 **Veja também**: [Integração Mercado Pago](../../../50--integrations/mercadopago.md) • [MercadoPagoSubscription](../../../40--entities/entities/mercadopago_subscription.entity.md) • [Memberships](../../database-patterns/memberships.md) • [Bloquear Usuário](../users/user-block.md)
