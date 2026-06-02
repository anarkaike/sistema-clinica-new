---
title: Regras de Negócio · Businesses
subtitle: business-patterns/businesses
description: Regras do ciclo de vida do tenant raiz (Business) — criação, atualização, remoção e bloqueio por pagamento.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Arquitetura](../../README.md) > [Business Patterns](../README.md) > Businesses

# 🏢 Regras de Negócio · Businesses

**Regras que governam o `Business` — o tenant raiz do SaaS. Cada clínica é um Business, com seu plano, unidades e membros.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 🎯 Visão Geral

O `Business` é a raiz da hierarquia multi-tenant: `Business → BusinessUnit → (Appointments, Sales, ...)`. Todo dado operacional é escopado por `business_id` (ver **[Multi-Tenancy](../../backend-patterns/multi-tenancy.md)**).

```mermaid
erDiagram
    Business ||--o{ BusinessUnit : "tem"
    Business ||--o{ Membership : "membros"
    Business }o--|| Plan : "assina"
    Business }o--|| MarketVertical : "segmento"
```

## 📑 Conteúdo

| Documento | Regra |
| :--- | :--- |
| **[business-create.md](business-create.md)** | Onboarding: cria Business + unidade + admin + membership. |
| **[business-update.md](business-update.md)** | Atualização com merge profundo de JSON (cores/imagens). |
| **[business-delete.md](business-delete.md)** | Remoção (soft delete) do tenant raiz. |
| **[business-block-by-payment.md](business-block-by-payment.md)** | Bloqueio por inadimplência (estado atual e lacunas). |

## 🤝 Convenções Locais

1. `Business` **não** usa `TenantOwned` — ele *é* o tenant. O isolamento aplica-se às entidades filhas.
2. Onboarding transacional via `BusinessRegistrationService` (garante atomicidade).
3. Todo `Business` deve ter ao menos uma `BusinessUnit` (garantido por `BusinessObserver`).

---

> 🔗 **Veja também**: [Entidade Business](../../../40--entities/entities/business.entity.md) • [Memberships](../../database-patterns/memberships.md) • [Multi-Tenancy](../../backend-patterns/multi-tenancy.md)
