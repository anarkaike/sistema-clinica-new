---
title: Entidade MercadoPagoTransaction
subtitle: Pagamentos Mercado Pago
description: Documentação técnica da entidade MercadoPagoTransaction, que persiste pagamentos processados pelo gateway Mercado Pago.
author: Data Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > MercadoPagoTransaction

# 💳 Entidade: MercadoPagoTransaction

**Persiste cada pagamento processado pelo gateway Mercado Pago (espelho local do recurso `payment` da API), incluindo valores líquidos, taxas e metadados de webhook.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Autor**: Data Chapter
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Business](business.entity.md) • [BusinessIntegration](business_integration.entity.md) • [MercadoPagoSubscription](mercadopago_subscription.entity.md) • [Transaction](transaction.entity.md) • [Integração Mercado Pago](../../50--integrations/mercadopago.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio) • [Backend](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `mercadopago_transactions` |
| **Model Laravel** | `App\Models\MercadoPagoTransaction` |
| **Chave Primária** | `transaction_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`, FK `business_id` cascade) |
| **Soft Deletes?** | ✅ Sim |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    MercadoPagoTransaction }o--|| Business : "pertence"
    MercadoPagoTransaction {
        bigint transaction_id PK
        bigint business_id FK
        string payment_id
        string status
        decimal amount
        decimal net_amount
        decimal fee_amount
        string external_reference
        json webhook_data
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `transaction_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `payment_id` | `string` | ✅ | ID do pagamento no Mercado Pago (**único**, indexado) |
| `status` | `string` | ✅ | `approved`, `pending`, `rejected`, `refunded`, `cancelled` (indexado) |
| `status_detail` | `string` | ❌ | Detalhe do status retornado pela API |
| `amount` | `decimal(10,2)` | ✅ | Valor bruto |
| `net_amount` | `decimal(10,2)` | ❌ | Valor líquido após taxas |
| `fee_amount` | `decimal(10,2)` | ❌ | Taxa cobrada pelo Mercado Pago |
| `currency` | `string(3)` | ✅ | Moeda (default `BRL`) |
| `payment_method_id` | `string` | ❌ | Método de pagamento (ex.: `master`, `pix`) |
| `payment_type` | `string` | ❌ | `credit_card`, `debit_card`, `ticket`, etc. |
| `installments` | `integer` | ✅ | Número de parcelas (default `1`) |
| `payer_email` / `payer_name` / `payer_document` | `string` | ❌ | Dados do pagador |
| `external_reference` | `string` | ❌ | Referência externa (ex.: `sale_id`, indexado) |
| `description` | `text` | ❌ | Descrição do pagamento |
| `webhook_data` | `json` | ❌ | Payload completo recebido via webhook |
| `processed_at` | `timestamp` | ❌ | Quando o webhook foi processado |
| `retry_count` | `integer` | ✅ | Tentativas de reprocessamento (default `0`) |
| `last_error` | `text` | ❌ | Última mensagem de erro |

> 🔎 **Índices**: único em `payment_id`; compostos em `(business_id, status)` e `(business_id, created_at)`.

## 🔒 Regras de Negócio

- **Idempotência**: `payment_id` é único — um mesmo pagamento do Mercado Pago não gera duas linhas. Webhooks repetidos devem atualizar, não duplicar.
- **Estados** (helpers no model): `isApproved()` (`approved`), `isPending()` (`pending`), `isRejected()` (`rejected` ou `cancelled`).
- **Processamento**: `markAsProcessed()` define `processed_at = now()`; `incrementRetry($error)` incrementa `retry_count` e grava `last_error`.
- **Isolamento por Tenant**: `TenantOwned` filtra por `business_id`.

## 💻 Backend Implementation

### Model
```php
// app/Models/MercadoPagoTransaction.php
class MercadoPagoTransaction extends Model
{
    use HasFactory, SoftDeletes, TenantOwned;

    protected $table = 'mercadopago_transactions';
    protected $primaryKey = 'transaction_id';

    protected $casts = [
        'amount' => 'decimal:2',
        'net_amount' => 'decimal:2',
        'fee_amount' => 'decimal:2',
        'installments' => 'integer',
        'retry_count' => 'integer',
        'webhook_data' => 'array',
        'processed_at' => 'datetime',
    ];

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
}
```

> ℹ️ A captura e o processamento de webhooks são descritos em **[Integração Mercado Pago](../../50--integrations/mercadopago.md)** (Service, Gateway e WebhookHandler).

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Data Chapter | Criação da ficha (model/migration de 2026-01-18 ainda sem documentação). |
