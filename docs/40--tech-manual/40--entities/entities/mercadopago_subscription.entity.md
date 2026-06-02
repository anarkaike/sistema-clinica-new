---
title: Entidade MercadoPagoSubscription
subtitle: Assinaturas Mercado Pago
description: Documentação técnica da entidade MercadoPagoSubscription, que persiste assinaturas recorrentes (preapproval) do gateway Mercado Pago.
author: Data Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > MercadoPagoSubscription

# 🔁 Entidade: MercadoPagoSubscription

**Persiste assinaturas recorrentes (recurso `preapproval` da API do Mercado Pago) — usadas, por exemplo, para a cobrança recorrente de planos SaaS dos tenants.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Autor**: Data Chapter
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Business](business.entity.md) • [Plan](plan.entity.md) • [BusinessIntegration](business_integration.entity.md) • [MercadoPagoTransaction](mercadopago_transaction.entity.md) • [Integração Mercado Pago](../../50--integrations/mercadopago.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio) • [Backend](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `mercadopago_subscriptions` |
| **Model Laravel** | `App\Models\MercadoPagoSubscription` |
| **Chave Primária** | `subscription_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`, FK `business_id` cascade) |
| **Soft Deletes?** | ✅ Sim |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    MercadoPagoSubscription }o--|| Business : "pertence"
    MercadoPagoSubscription {
        bigint subscription_id PK
        bigint business_id FK
        string preapproval_id
        string status
        decimal amount
        string frequency
        datetime next_payment_date
        json webhook_data
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `subscription_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `preapproval_id` | `string` | ✅ | ID da assinatura no Mercado Pago (**único**, indexado) |
| `status` | `string` | ✅ | `authorized`, `paused`, `cancelled`, `pending` (indexado) |
| `reason` | `string` | ❌ | Motivo/descrição da assinatura |
| `plan_id` | `string` | ❌ | Identificador do plano associado |
| `amount` | `decimal(10,2)` | ✅ | Valor da cobrança recorrente |
| `currency` | `string(3)` | ✅ | Moeda (default `BRL`) |
| `frequency` | `string` | ❌ | `monthly`, `yearly` |
| `frequency_type` | `integer` | ❌ | Tipo de frequência (conforme API) |
| `start_date` / `end_date` / `next_payment_date` | `timestamp` | ❌ | Datas do ciclo de cobrança |
| `payer_email` / `payer_name` | `string` | ❌ | Dados do assinante |
| `external_reference` | `string` | ❌ | Referência externa (indexado) |
| `webhook_data` | `json` | ❌ | Payload completo recebido via webhook |

> 🔎 **Índices**: único em `preapproval_id`; composto em `(business_id, status)`.

## 🔒 Regras de Negócio

- **Idempotência**: `preapproval_id` é único — uma assinatura do Mercado Pago corresponde a exatamente uma linha.
- **Estados** (helpers no model): `isActive()` (`authorized`), `isPaused()` (`paused`), `isCancelled()` (`cancelled`).
- **Ciclo de cobrança**: `next_payment_date` orienta a próxima cobrança recorrente; webhooks de `subscription` atualizam o status.
- **Isolamento por Tenant**: `TenantOwned` filtra por `business_id`.

## 💻 Backend Implementation

### Model
```php
// app/Models/MercadoPagoSubscription.php
class MercadoPagoSubscription extends Model
{
    use HasFactory, SoftDeletes, TenantOwned;

    protected $table = 'mercadopago_subscriptions';
    protected $primaryKey = 'subscription_id';

    protected $casts = [
        'amount' => 'decimal:2',
        'frequency_type' => 'integer',
        'webhook_data' => 'array',
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'next_payment_date' => 'datetime',
    ];

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
}
```

> ℹ️ O fluxo de webhooks (`type = subscription`) é descrito em **[Integração Mercado Pago](../../50--integrations/mercadopago.md)**.

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Data Chapter | Criação da ficha (model/migration de 2026-01-18 ainda sem documentação). |
