---
title: Arquitetura em Camadas (Domain / Application / Infrastructure)
subtitle: Backend Patterns
description: Separação DDD-lite em contextos delimitados (Agenda, Finance, Integrations) com Domain, Application e Infrastructure.
author: Architecture Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Arquitetura em Camadas

# 🧱 Arquitetura em Camadas (DDD-lite)

**Além do Laravel "clássico" (Controller → Service → Model), os fluxos críticos são organizados em contextos delimitados com camadas Domain / Application / Infrastructure, isolando regra de negócio de framework e I/O.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [Agenda · Booking Flow](agenda-booking.md) • [Finance Outbox](finance-outbox.md) • [Integrations · Mail](integrations-mail.md) • [Services](services.md) • [Repositories](repositories.md)

## 🎯 Visão Geral

A maior parte do CRUD usa o caminho enxuto (Controller Orion + Service + Eloquent). Para fluxos com **regra de negócio relevante** (agendar, registrar venda, capturar pagamento, enviar mensagem), o código adota uma separação por camadas dentro de **contextos** (`app/Domain`, `app/Application`, `app/Infrastructure`).

```mermaid
flowchart TD
    HTTP[Controller / Webhook] --> APP
    subgraph APP[Application]
      C[Command DTO] --> H[Handler]
    end
    H --> DOM
    subgraph DOM[Domain]
      E[Entities / Aggregates]
      VO[Value Objects]
      EV[Domain Events]
      CT[Contracts/Interfaces]
    end
    H --> INFRA
    subgraph INFRA[Infrastructure]
      REPO[Eloquent Repositories]
      GW[Gateways externos]
    end
    INFRA -.implementa.-> CT
```

## 📚 Responsabilidades por camada

| Camada | Pasta | Responsabilidade | Não pode |
| :--- | :--- | :--- | :--- |
| **Domain** | `app/Domain/<Contexto>` | Entidades/Agregados, Value Objects (imutáveis), Eventos de domínio, **Contratos** (interfaces) | Conhecer Eloquent, Request, HTTP |
| **Application** | `app/Application/<Contexto>` | Commands (DTOs de entrada), Handlers (orquestração), Services de caso de uso | Conter regra de domínio pura ou I/O direto |
| **Infrastructure** | `app/Infrastructure/<Contexto>` | Implementações concretas: Repositories Eloquent, Gateways de APIs externas | Conter regra de negócio |

A ligação **Domain ↔ Infrastructure** é feita por **contratos**: o domínio declara a interface (ex.: `SalesRepository`, `PaymentGatewayInterface`), a infraestrutura implementa, e o container resolve por binding (ver [Services](services.md)).

## 🗺️ Contextos delimitados

### Agenda (`*/Agenda`)
- **Domain**: `ValueObjects/TimeSlot`, `Events/AppointmentBooked`.
- **Application**: `Commands/BookAppointmentCommand`, `Handlers/BookAppointmentHandler`, `Data/BookAppointmentData`, `Services/SaleItemConsumptionService`.
- Detalhes: **[Agenda · Booking Flow](agenda-booking.md)**.

### Finance (`*/Finance`)
- **Domain**: `Entities/SaleAggregate`, `Entities/SaleItem`; `ValueObjects/Money`, `InstallmentPlan`, `PaymentMethod`; `Events/SaleRegistered`, `PaymentCaptured`; `Contracts/SalesRepository`, `TransactionsRepository`.
- **Application**: `Commands/RegisterSaleCommand`, `CapturePaymentCommand` + Handlers + Data.
- **Infrastructure**: `Persistence/Eloquent{Sales,Transactions}Repository`, `Gateways/{MercadoPago,Dummy,Null}PaymentGateway` (`PaymentGatewayInterface`).
- Detalhes: **[Finance Outbox](finance-outbox.md)**.

### Integrations (`Domain/Integrations`)
- Mensageria (`Data/Send{Text,Media}MessageData`) e e-mail (`Mail/MailerProviderContract` + providers Mailersend, Value Objects de e-mail).
- Detalhes: **[Integrations · Mail](integrations-mail.md)**.

## 🔒 Regras & Boas Práticas

1. **Value Objects imutáveis**: validação no construtor (ex.: `TimeSlot` exige `end > start`, `Money` encapsula valor/moeda). Nunca usar arrays soltos para conceitos do domínio.
2. **Handlers idempotentes** e transacionais: persistência dentro de `DB::transaction`; eventos despachados **após** o commit.
3. **Domínio livre de framework**: nada de `Eloquent`/`Request` em `app/Domain`. Dependa de contratos.
4. **Eventos de domínio** desacoplam efeitos colaterais (notificações, outbox, sync) dos handlers — adicione listeners sem tocar no handler.
5. **CRUD simples não precisa de camadas**: use o caminho enxuto (Orion + Service). Reserve este padrão para fluxos com invariantes de negócio.

> [!NOTE]
> Há duplicação histórica em `Infrastructure/Finance/Persistence` e `Infrastructure/Finance/Repositories` (ambas com `Eloquent*Repository`). Consolidar numa única pasta é um débito técnico de baixo risco.

---

> 🔗 **Veja também**: [Services](services.md) • [Repositories](repositories.md) • [Models](models.md)
