---
title: Entidade BusinessIntegration
subtitle: Credenciais de Integrações por Tenant
description: Documentação técnica da entidade BusinessIntegration, que armazena credenciais e configurações de provedores externos por clínica.
author: Data Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > BusinessIntegration

# 🔌 Entidade: BusinessIntegration

**Armazena, por tenant (`Business`), as credenciais e configurações de provedores externos — por exemplo o gateway de pagamento Mercado Pago.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Autor**: Data Chapter
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Business](business.entity.md) • [MercadoPagoTransaction](mercadopago_transaction.entity.md) • [MercadoPagoSubscription](mercadopago_subscription.entity.md) • [Integração Mercado Pago](../../50--integrations/mercadopago.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--segurança) • [Backend](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `business_integrations` |
| **Model Laravel** | `App\Models\BusinessIntegration` |
| **Chave Primária** | `id` |
| **Tenant Aware?** | ✅ Sim (FK `business_id`, `cascade`) |
| **Soft Deletes?** | ❌ Não |
| **Timestamps** | `created_at`, `updated_at` |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    BusinessIntegration }o--|| Business : "pertence"
    BusinessIntegration {
        bigint id PK
        bigint business_id FK
        string provider
        string status
        jsonb credentials
        jsonb settings
        string webhook_url
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant). `cascadeOnDelete` |
| `provider` | `string(50)` | ✅ | Identificador do provedor (ex.: `mercadopago`) |
| `status` | `string(20)` | ✅ | `active` / `inactive` (default `active`) |
| `credentials` | `jsonb` | ✅ | Credenciais sensíveis (ex.: `access_token`, `public_key`). **Oculto** na serialização |
| `settings` | `jsonb` | ❌ | Configurações adicionais do provedor |
| `webhook_url` | `string(500)` | ❌ | URL de webhook específica do tenant |

> 🔐 **Índices**: único em `(business_id, provider)`; composto em `(provider, status)`.

## 🔒 Regras de Negócio & Segurança

- **Uma integração por (tenant, provedor)**: o índice único `(business_id, provider)` impede duplicidade — cada clínica tem no máximo um registro ativo por provedor.
- **`credentials` nunca é serializado**: a coluna está em `$hidden`; nunca é retornada por API Resources. Tratar como segredo (não logar).
- **Resolução de credenciais (multi-tenant)**: o `MercadoPagoClient` consulta `business_integrations` (`provider = 'mercadopago'`, `status = 'active'`) e, **se não encontrar**, faz *fallback* para as credenciais globais em `config/mercadopago.php`. Ver [Integração Mercado Pago](../../50--integrations/mercadopago.md).
- **Helpers**: `getCredential($key, $default)`, `getSetting($key, $default)`, `isActive()`.
- **Scopes**: `provider($p)`, `active()`, `forBusiness($id)`.

## 💻 Backend Implementation

### Model
```php
// app/Models/BusinessIntegration.php
class BusinessIntegration extends Model
{
    protected $table = 'business_integrations';

    protected $fillable = [
        'business_id', 'provider', 'status',
        'credentials', 'settings', 'webhook_url',
    ];

    protected $casts = [
        'credentials' => 'array',
        'settings' => 'array',
    ];

    protected $hidden = ['credentials']; // segredo: nunca exposto

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
}
```

### Cadastro de credenciais de um tenant
```php
BusinessIntegration::create([
    'business_id' => $business->business_id,
    'provider'    => 'mercadopago',
    'status'      => 'active',
    'credentials' => [
        'access_token' => 'APP_USR-tenant-token',
        'public_key'   => 'APP_USR-tenant-public-key',
    ],
    'webhook_url' => 'https://tenant.example.com/webhook',
]);
```

> ℹ️ Esta entidade é consumida por `App\Services\Integrations\MercadoPago\MercadoPagoClient`. Para o fluxo completo de pagamentos/webhooks, ver a página de integração.

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Data Chapter | Criação da ficha (gap de documentação identificado na auditoria). |
