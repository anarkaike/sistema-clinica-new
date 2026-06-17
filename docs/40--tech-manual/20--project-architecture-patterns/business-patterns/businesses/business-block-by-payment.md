---
title: Regra · Bloqueio por Pagamento
subtitle: business-patterns/businesses
description: Suspensão de acesso de um tenant por inadimplência via blocked_at + evento/listener + middleware opt-in.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Businesses](README.md) > Bloqueio por Pagamento

# 🔒 Regra: Bloqueio por Pagamento (Inadimplência)

**Quando a assinatura de um tenant deixa de estar em dia, o acesso deve ser restringido até a regularização.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter
>
> ![Status](https://img.shields.io/badge/Status-Implementado_(opt--in)-success?style=flat-square)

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

## ⚙️ Implementação

O bloqueio automático por inadimplência usa uma flag reversível no `Business` (não muta memberships):

| Peça | Onde | Papel |
| :--- | :--- | :--- |
| `businesses.blocked_at` / `blocked_reason` | migration `add_blocked_at_to_businesses_table` | Estado de bloqueio (nulo = ativo); `Business::isBlocked()` |
| `SubscriptionStatusChanged` (evento) | `app/Domain/Finance/Events` | Emitido pelo webhook ao mudar status da assinatura (`lapsed()`/`restored()`) |
| `MercadoPagoWebhookHandler::handleSubscription` | [Integração Mercado Pago](../../../50--integrations/mercadopago.md) | Dispara o evento quando há `business_id` |
| `ApplyTenantBlockOnSubscription` (listener) | `app/Listeners/Finance` | `cancelled`/`paused` → seta `blocked_at`; `authorized` → limpa |
| `EnsureBusinessNotBlocked` (middleware) | alias `business.active` | Responde **402 Payment Required** quando o tenant está bloqueado |

```mermaid
flowchart LR
    WH[Webhook subscription] --> EV[SubscriptionStatusChanged]
    EV --> L[ApplyTenantBlockOnSubscription]
    L -->|cancelled/paused| B[(blocked_at = now)]
    L -->|authorized| U[(blocked_at = null)]
    REQ[Request em rota protegida] --> MW{business.active}
    MW -->|bloqueado| R402[402 Payment Required]
    MW -->|ativo| OK[segue]
```

### Fluxo
1. O webhook de assinatura atualiza `mercadopago_subscriptions.status` e dispara `SubscriptionStatusChanged(businessId, status)`.
2. `ApplyTenantBlockOnSubscription` define/limpa `businesses.blocked_at` conforme o status.
3. Rotas operacionais protegidas com o alias `business.active` retornam **402** enquanto bloqueado.

> [!WARNING]
> **Aplicação é opt-in (intencional).** O middleware **não** é global: deve ser aplicado apenas a grupos de rotas operacionais — **nunca** às rotas de billing/pagamento/login, senão o tenant não conseguiria regularizar. O bloqueio é reversível e **não** remove memberships (ver [Bloquear Usuário](../users/user-block.md) para o bloqueio por vínculo).

---

> 🔗 **Veja também**: [Integração Mercado Pago](../../../50--integrations/mercadopago.md) • [MercadoPagoSubscription](../../../40--entities/entities/mercadopago_subscription.entity.md) • [Memberships](../../database-patterns/memberships.md) • [Bloquear Usuário](../users/user-block.md)
