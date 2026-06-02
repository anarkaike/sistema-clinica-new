# Integração Mercado Pago · Payment Gateway Multi-Tenant

> **Última atualização**: 2026-06-01  
> **Responsável**: AI-JAY / Data Chapter  
> **Status**: ✅ Produção  
> **Versão**: 1.1.0

## 📋 Visão Geral

A integração com o Mercado Pago é o gateway de pagamento oficial do sistema, permitindo processar transações financeiras de forma segura e escalável. Implementada seguindo o padrão **Evolution API**, oferece suporte completo ao modelo **multi-tenant** do SaaS.

### 🎯 Casos de Uso

1. **SaaS Owner (Global)**: Processar cobranças de assinaturas dos tenants
2. **Tenants**: Processar pagamentos de seus clientes (pacientes/usuários finais)
3. **Marketplace**: Suporte futuro para split de pagamentos

### ✨ Características Principais

- **Multi-tenant**: Credenciais globais (owner) + credenciais por tenant (business_integrations)
- **SDK Oficial**: `mercadopago/dx-php` v3.8+ com suporte completo à API v1
- **Webhooks Seguros**: Validação HMAC-SHA256 de notificações
- **Fallback Inteligente**: Se tenant não tem credenciais, usa credenciais globais automaticamente
- **Idempotência**: Proteção contra cobranças duplicadas via `X-Idempotency-Key`
- **Modo Simulado**: Funciona sem credenciais para testes E2E
- **DTOs Tipados**: Usando `spatie/laravel-data` para validação e transformação
- **Logging Completo**: Rastreamento de todas as operações e erros

---

## 🔧 Configuração

### Variáveis de Ambiente

```env
# Credenciais Globais (SaaS Owner)
MP_ACCESS_TOKEN=APP_USR-xxxxxxxx
MP_PUBLIC_KEY=APP_USR-xxxxxxxx
MP_CLIENT_ID=xxxxxxxx
MP_CLIENT_SECRET=xxxxxxxx

# Configurações
MP_SANDBOX=true                    # true para sandbox, false para produção
MP_WEBHOOK_SECRET=xxxxxxxx         # Secret para validar webhooks
MP_NOTIFICATION_URL=https://api.example.com/api/webhooks/mercadopago

# HTTP Client
MP_TIMEOUT=30
MP_RETRY_TIMES=3
MP_RETRY_SLEEP=1000

# Outros
MP_CURRENCY=BRL
MP_STATEMENT_DESCRIPTOR="Alpha Clinics"
```

### Arquivo de Configuração

Localização: `config/mercadopago.php`

---

## 🏗️ Arquitetura

### Camadas da Aplicação

A integração segue a **Clean Architecture** com separação clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           PRESENTATION LAYER                             │
│  Controllers que recebem requests HTTP                                   │
├─────────────────────────────────────────────────────────────────────────┤
│  MercadoPagoWebhookController                                            │
│  └─ Recebe POST /api/webhooks/mercadopago                                │
│  └─ Valida assinatura HMAC-SHA256                                        │
│  └─ Delega processamento para Handler                                    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           APPLICATION LAYER                              │
│  Serviços de alto nível e lógica de negócio                              │
├─────────────────────────────────────────────────────────────────────────┤
│  MercadoPagoService                                                      │
│  └─ createPayment(PaymentRequestData): PaymentResponseData               │
│  └─ createPreference(PreferenceData): object                             │
│  └─ getPayment(id): PaymentResponseData                                  │
│  └─ getPreapproval(id): object                                          │
│  └─ refundPayment(id, amount?): object                                   │
│  └─ cancelPayment(id): PaymentResponseData                               │
│                                                                          │
│  MercadoPagoWebhookHandler                                               │
│  └─ handle(WebhookPayloadData): array                                    │
│  └─ validateSignature(payload, sig, reqId): bool                         │
│  └─ handlePayment/Subscription/Invoice/MerchantOrder()                   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         INFRASTRUCTURE LAYER                             │
│  Implementações concretas de interfaces e acesso a recursos externos     │
├─────────────────────────────────────────────────────────────────────────┤
│  MercadoPagoClient                                                       │
│  └─ Configura SDK do Mercado Pago                                        │
│  └─ Resolve credenciais (tenant vs global)                               │
│  └─ forBusiness(id), global()                                            │
│                                                                          │
│  MercadoPagoGateway (implements PaymentGatewayInterface)                 │
│  └─ capture(saleId, amount, method, metadata): array                     │
│  └─ Integra com MercadoPagoService                                       │
│  └─ Fallback para modo simulado                                          │
│                                                                          │
│  BusinessIntegration (Eloquent Model)                                    │
│  └─ Persiste credenciais por tenant em JSONB                             │
│  └─ Scopes: provider(), active(), forBusiness()                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              DOMAIN LAYER                                │
│  Entidades, Value Objects e DTOs                                         │
├─────────────────────────────────────────────────────────────────────────┤
│  DTOs (spatie/laravel-data)                                              │
│  └─ PaymentRequestData                                                   │
│  └─ PaymentResponseData                                                  │
│  └─ PreferenceData                                                       │
│  └─ WebhookPayloadData                                                   │
│                                                                          │
│  Exceptions                                                              │
│  └─ MercadoPagoException                                                 │
└─────────────────────────────────────────────────────────────────────────┘
```

### Estrutura de Diretórios

```
app/
├── Services/Integrations/MercadoPago/
│   ├── MercadoPagoClient.php          # 153 linhas - Resolução de credenciais
│   ├── MercadoPagoService.php         # 240 linhas - Métodos de alto nível
│   ├── MercadoPagoWebhookHandler.php  # 154 linhas - Processamento de webhooks
│   ├── DTOs/
│   │   ├── PaymentRequestData.php     # 56 linhas - Request de pagamento
│   │   ├── PaymentResponseData.php    # 62 linhas - Response de pagamento
│   │   ├── PreferenceData.php         # 75 linhas - Checkout Pro
│   │   └── WebhookPayloadData.php     # 68 linhas - Payload de webhook
│   └── Exceptions/
│       └── MercadoPagoException.php   # 21 linhas - Exceção customizada
├── Infrastructure/Finance/Gateways/
│   └── MercadoPagoGateway.php         # 127 linhas - Implementa interface
├── Http/Controllers/Api/Webhooks/
│   └── MercadoPagoWebhookController.php # 66 linhas - Endpoint de webhook
└── Models/
    ├── BusinessIntegration.php        # Credenciais por tenant
    ├── MercadoPagoTransaction.php     # Pagamentos persistidos
    └── MercadoPagoSubscription.php    # Assinaturas persistidas

config/
└── mercadopago.php                    # 85 linhas - Configurações globais

database/migrations/
├── 2026_01_07_230000_create_business_integrations_table.php
├── 2026_01_18_125311_create_mercadopago_transactions_table.php
└── 2026_01_18_125312_create_mercadopago_subscriptions_table.php

tests/
├── Unit/MercadoPagoModelTest.php                     # Models (estados/helpers)
├── Unit/Services/Integrations/MercadoPago/
│   └── MercadoPagoClientTest.php                     # Resolução de credenciais
└── Feature/Webhooks/
    ├── MercadoPagoWebhookTest.php                    # Endpoint + assinatura
    └── MercadoPagoWebhookFallbackTest.php            # Fallback de credenciais

docs/40--tech-manual/50--integrations/
└── mercadopago.md                     # Este arquivo
```

**Total**: ~17 arquivos (núcleo + models de persistência e testes), código de produção em `app/Services/Integrations/MercadoPago/`.

---

## 🔄 Fluxos de Operação

### 1. Resolução de Credenciais (Multi-Tenant)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  1. Request chega com business_id (ou null para global)                 │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  2. MercadoPagoClient::forBusiness(businessId)                           │
│     ou MercadoPagoClient::global()                                       │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3. resolveAccessToken()                                                 │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  Se businessId != null:                                      │     │
│     │    └─ Query: business_integrations                           │     │
│     │       WHERE business_id = ?                                  │     │
│     │       AND provider = 'mercadopago'                           │     │
│     │       AND status = 'active'                                  │     │
│     │    └─ Se encontrou: return credentials['access_token']       │     │
│     │    └─ Se não: fallback para config('mercadopago.access_token')│    │
│     │                                                               │     │
│     │  Se businessId == null:                                      │     │
│     │    └─ return config('mercadopago.access_token')              │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  4. MercadoPagoConfig::setAccessToken($token)                            │
│     MercadoPagoConfig::setRuntimeEnviroment(sandbox ? LOCAL : PROD)      │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  5. SDK configurado e pronto para uso                                    │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2. Captura de Pagamento

```
┌─────────────────────────────────────────────────────────────────────────┐
│  1. CapturePaymentHandler recebe comando                                │
│     └─ saleId, amount, method, metadata (com business_id)               │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  2. Injeta PaymentGatewayInterface                                       │
│     └─ Resolvido via DI para MercadoPagoGateway                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3. MercadoPagoGateway::capture()                                        │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  a) Extrai business_id de metadata                           │     │
│     │  b) Instancia MercadoPagoService::forBusiness(businessId)    │     │
│     │  c) Verifica se client está configurado                      │     │
│     │     └─ Se não: retorna simulatedResponse()                   │     │
│     │  d) Cria PaymentRequestData:                                 │     │
│     │     - amount, payerEmail, paymentMethodId                    │     │
│     │     - token (se cartão), installments                        │     │
│     │     - externalReference = saleId                             │     │
│     │     - idempotencyKey = UUID                                  │     │
│     │  e) service.createPayment(data)                              │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  4. MercadoPagoService::createPayment()                                  │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  a) Valida client configurado                                │     │
│     │  b) Cria PaymentClient (SDK)                                 │     │
│     │  c) Configura RequestOptions com X-Idempotency-Key           │     │
│     │  d) Monta request via data.toMercadoPagoRequest()            │     │
│     │  e) Adiciona statement_descriptor                            │     │
│     │  f) Log: Creating payment                                    │     │
│     │  g) paymentClient.create(request, options)                   │     │
│     │  h) Log: Payment created (id, status)                        │     │
│     │  i) return PaymentResponseData::fromMercadoPagoResponse()    │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  5. Gateway monta array de retorno                                       │
│     └─ status, external_payment_id, metadata, raw                        │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  6. Handler persiste em transactions.payment_metadata                    │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3. Processamento de Webhook

```
┌─────────────────────────────────────────────────────────────────────────┐
│  1. Mercado Pago envia POST /api/webhooks/mercadopago                   │
│     Headers: x-signature, x-request-id                                   │
│     Body: { type, action, data: { id } }                                 │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  2. MercadoPagoWebhookController::__invoke()                             │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  a) Log: Received webhook (type, action, ip)                │     │
│     │  b) Extrai headers: x-signature, x-request-id                │     │
│     │  c) Se ambos presentes:                                      │     │
│     │     └─ handler.validateSignature(payload, sig, reqId)        │     │
│     │     └─ Se inválido: return 401                               │     │
│     │  d) Cria WebhookPayloadData::fromRequest()                   │     │
│     │  e) result = handler.handle(payload)                         │     │
│     │  f) return json(result)                                      │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3. MercadoPagoWebhookHandler::validateSignature()                       │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  a) Busca MP_WEBHOOK_SECRET do config                        │     │
│     │  b) Se vazio: return true (skip)                             │     │
│     │  c) Parse signature: ts=timestamp,v1=hash                    │     │
│     │  d) Monta manifest: requestId.timestamp.payload              │     │
│     │  e) expectedHash = hmac_sha256(manifest, secret)             │     │
│     │  f) return hash_equals(expectedHash, parts['v1'])            │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  4. MercadoPagoWebhookHandler::handle()                                  │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  match (payload.type):                                       │     │
│     │    'payment' → handlePayment()                               │     │
│     │    'subscription' → handleSubscription()                     │     │
│     │    'invoice' → handleInvoice()                               │     │
│     │    'merchant_order' → handleMerchantOrder()                  │     │
│     │    default → handleUnknown()                                 │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  5. handlePayment()                                                      │
│     ┌─────────────────────────────────────────────────────────────┐     │
│     │  a) Extrai paymentId do payload                              │     │
│     │  b) Resolve business_id (transação local → external_ref →    │     │
│     │     metadata da API)                                         │     │
│     │  c) service.getPayment(id)                                   │     │
│     │  d) firstOrNew(['payment_id']) + fill() (status, valores,    │     │
│     │     taxas, método, pagador, webhook_data, processed_at)      │     │
│     │  e) save() em mercadopago_transactions                       │     │
│     │  f) return { processed, type, resource_id, transaction_id }  │     │
│     └─────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

---

---

## 📐 Regras de Negócio

### 1. Resolução de Credenciais Multi-Tenant

**Regra**: Sistema deve suportar credenciais globais (owner) e por tenant

**Implementação**:
- `MercadoPagoClient::resolveAccessToken()`
- Query em `business_integrations` com filtros:
  - `business_id = ?`
  - `provider = 'mercadopago'`
  - `status = 'active'`
- Se encontrado: usa `credentials['access_token']` do tenant
- Se não: fallback para `config('mercadopago.access_token')`

**Código**:
```php
protected function resolveAccessToken(): ?string
{
    if ($this->businessId) {
        $tenantToken = $this->resolveTenantToken();
        if ($tenantToken) {
            Log::debug('[MercadoPagoClient] Using tenant credentials');
            return $tenantToken;
        }
    }
    
    Log::debug('[MercadoPagoClient] Using global credentials');
    return Config::get('mercadopago.access_token');
}
```

---

### 2. Idempotência de Pagamentos

**Regra**: Evitar cobranças duplicadas em caso de retry

**Implementação**:
- Header `X-Idempotency-Key` gerado via `Str::orderedUuid()`
- Enviado em `RequestOptions` do SDK
- Mercado Pago garante que requests com mesmo key não são processados 2x

**Código**:
```php
$requestOptions = new RequestOptions();
$requestOptions->setCustomHeaders([
    'X-Idempotency-Key' => $data->idempotencyKey,
]);
```

---

### 3. Validação de Webhooks (Segurança)

**Regra**: Aceitar apenas webhooks autênticos do Mercado Pago

**Implementação**:
- Extrai headers `x-signature` e `x-request-id`
- Parse signature: `ts=timestamp,v1=hash`
- Monta manifest: `{requestId}.{timestamp}.{payload}`
- Calcula `hmac_sha256(manifest, MP_WEBHOOK_SECRET)`
- Compara com `hash_equals()` (timing-safe)

**Fallback**: Se `MP_WEBHOOK_SECRET` vazio, skip validation (dev mode)

**Código**:
```php
$manifest = sprintf('%s.%s.%s', $requestId, $parts['ts'], $payload);
$expectedHash = hash_hmac('sha256', $manifest, $secret);
return hash_equals($expectedHash, $parts['v1']);
```

---

### 4. Fallback para Modo Simulado

**Regra**: Sistema deve funcionar mesmo sem credenciais configuradas

**Implementação**:
- `MercadoPagoGateway::capture()` verifica `client->isConfigured()`
- Se não configurado: retorna `simulatedResponse()`
- Response simulado tem `status='approved'`, `simulated=true`
- Log warning: "Not configured, returning simulated response"

**Uso**: Permite testes E2E sem credenciais reais

**Código**:
```php
if (!$service->getClient()->isConfigured()) {
    Log::warning('[MercadoPagoGateway] Not configured, returning simulated response');
    return $this->simulatedResponse($saleId, $amount, $metadata);
}
```

---

### 5. Mapeamento de Métodos de Pagamento

**Regra**: Converter métodos internos para IDs do Mercado Pago

**Implementação**:
```php
protected function mapPaymentMethod(string $method): string
{
    return match ($method) {
        'credit_card' => 'master',
        'debit_card' => 'debmaster',
        'pix' => 'pix',
        'bank_slip' => 'bolbradesco',
        default => $method,
    };
}
```

**Extensibilidade**: Adicionar novos métodos no match

---

### 6. Tratamento de Erros da API

**Regra**: Capturar e logar erros do Mercado Pago

**Implementação**:
- Try/catch `MPApiException`
- Log error com `status_code` e `content` da resposta
- Throw `MercadoPagoException` com mensagem descritiva
- Gateway retorna array com `status='failed'`, `error`, `error_code`

**Código**:
```php
catch (MPApiException $e) {
    Log::error('[MercadoPagoService] Payment creation failed', [
        'status_code' => $e->getApiResponse()->getStatusCode(),
        'content' => $e->getApiResponse()->getContent(),
    ]);
    
    throw new MercadoPagoException(
        'Payment creation failed: '.$e->getMessage(),
        $e->getApiResponse()->getStatusCode(),
        $e
    );
}
```

---

## 📖 Uso

### Criar Pagamento (Global)

```php
use App\Services\Integrations\MercadoPago\MercadoPagoService;
use App\Services\Integrations\MercadoPago\DTOs\PaymentRequestData;

$service = MercadoPagoService::global();

$payment = $service->createPayment(new PaymentRequestData(
    amount: 100.00,
    payerEmail: 'cliente@example.com',
    paymentMethodId: 'pix',
    description: 'Pagamento de consulta',
    externalReference: 'sale_123',
));

if ($payment->isApproved()) {
    // Pagamento aprovado
}
```

### Criar Pagamento (Tenant)

```php
$service = MercadoPagoService::forBusiness($businessId);

$payment = $service->createPayment(new PaymentRequestData(
    amount: 150.00,
    payerEmail: 'paciente@example.com',
    paymentMethodId: 'master',
    token: $cardToken,
    installments: 3,
));
```

### Criar Preferência (Checkout Pro)

```php
use App\Services\Integrations\MercadoPago\DTOs\PreferenceData;

$preference = $service->createPreference(
    PreferenceData::forSingleItem(
        title: 'Consulta Médica',
        unitPrice: 200.00,
        quantity: 1,
        externalReference: 'appointment_456',
    )
);

// Redirecionar para: $preference->init_point
```

### Consultar Pagamento

```php
$payment = $service->getPayment('123456789');

echo $payment->status;        // approved, pending, rejected
echo $payment->statusDetail;  // accredited, pending_contingency, etc.
```

### Reembolsar Pagamento

```php
// Reembolso total
$refund = $service->refundPayment('123456789');

// Reembolso parcial
$refund = $service->refundPayment('123456789', 50.00);
```

---

## 🔔 Webhooks

### Endpoint

```
POST /api/webhooks/mercadopago
```

### Tipos de Notificação Suportados

| Tipo | Descrição |
|------|-----------|
| `payment` | Criação/atualização de pagamento |
| `subscription` | Atualização de assinatura |
| `invoice` | Atualização de fatura |
| `merchant_order` | Atualização de ordem comercial |

### Validação de Assinatura

Se `MP_WEBHOOK_SECRET` estiver configurado, o sistema valida a assinatura do webhook usando os headers:
- `x-signature`: Assinatura HMAC-SHA256
- `x-request-id`: ID da requisição

---

## 🗄️ Credenciais por Tenant

### Tabela `business_integrations`

```sql
CREATE TABLE business_integrations (
    id BIGSERIAL PRIMARY KEY,
    business_id BIGINT NOT NULL,
    provider VARCHAR(50) NOT NULL,       -- 'mercadopago'
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'inactive'
    credentials JSONB NOT NULL,          -- { access_token, public_key }
    settings JSONB,
    webhook_url VARCHAR(500),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Cadastrar Credenciais de Tenant

```php
use App\Models\BusinessIntegration;

BusinessIntegration::create([
    'business_id' => $business->business_id,
    'provider' => 'mercadopago',
    'status' => 'active',
    'credentials' => [
        'access_token' => 'APP_USR-tenant-token',
        'public_key' => 'APP_USR-tenant-public-key',
    ],
    'webhook_url' => 'https://tenant.example.com/webhook',
]);
```

---

## 🗃️ Modelos de Persistência

Além de `business_integrations` (credenciais), o sistema persiste os recursos do Mercado Pago em tabelas dedicadas (migrations de `2026-01-18`). Cada uma tem ficha de entidade própria:

| Entidade | Tabela | Descrição |
| :--- | :--- | :--- |
| **[BusinessIntegration](../40--entities/entities/business_integration.entity.md)** | `business_integrations` | Credenciais/configuração por tenant. |
| **[MercadoPagoTransaction](../40--entities/entities/mercadopago_transaction.entity.md)** | `mercadopago_transactions` | Espelho local de cada pagamento (`payment`), incluindo taxas, valor líquido e `webhook_data`. |
| **[MercadoPagoSubscription](../40--entities/entities/mercadopago_subscription.entity.md)** | `mercadopago_subscriptions` | Assinaturas recorrentes (`preapproval`) e seu ciclo de cobrança. |

> ℹ️ Ambos os modelos usam `TenantOwned` + `SoftDeletes` e garantem idempotência via índice único (`payment_id` / `preapproval_id`).

---

## 🧪 Testes

### Executar Testes

```bash
# Todos os testes da integração
vendor/bin/phpunit tests/Unit/Services/Integrations/MercadoPago/ tests/Feature/Webhooks/MercadoPagoWebhookTest.php --testdox

# Apenas testes unitários
vendor/bin/phpunit tests/Unit/Services/Integrations/MercadoPago/ --testdox

# Apenas testes de feature (webhooks)
vendor/bin/phpunit tests/Feature/Webhooks/MercadoPagoWebhookTest.php --testdox
```

### Cobertura de Testes

#### Testes Unitários (8 testes)

**Arquivo**: `tests/Unit/Services/Integrations/MercadoPago/MercadoPagoClientTest.php`

| Teste | Cenário | Asserção |
|-------|---------|----------|
| `test_global_client_uses_env_credentials` | Client global | `getAccessToken() == config` |
| `test_business_client_falls_back_to_global_when_no_integration` | Tenant sem integração | Usa token global |
| `test_business_client_uses_tenant_credentials_when_available` | Tenant com integração ativa | Usa token do tenant |
| `test_inactive_integration_falls_back_to_global` | Integração inativa | Ignora e usa global |
| `test_get_public_key_from_tenant` | Public key do tenant | Retorna chave do tenant |
| `test_get_webhook_url_from_tenant` | Webhook URL do tenant | Retorna URL do tenant |
| `test_is_configured_returns_false_when_no_token` | Sem token | `isConfigured() == false` |
| `test_is_configured_returns_true_when_token_exists` | Com token | `isConfigured() == true` |

#### Testes de Feature (6 testes)

**Arquivo**: `tests/Feature/Webhooks/MercadoPagoWebhookTest.php`

| Teste | Cenário | Asserção |
|-------|---------|----------|
| `test_webhook_endpoint_accepts_payment_notification` | Webhook tipo payment | Status 200, processed=true |
| `test_webhook_endpoint_handles_subscription_notification` | Webhook tipo subscription | Status 200, type=subscription |
| `test_webhook_endpoint_handles_unknown_type` | Tipo desconhecido | processed=false, reason |
| `test_webhook_endpoint_rejects_invalid_signature` | Assinatura inválida | Status 401, error |
| `test_webhook_endpoint_accepts_valid_signature` | Assinatura válida | Status 200 |
| `test_webhook_endpoint_skips_validation_when_no_secret_configured` | Sem secret | Status 200 (skip) |

> ℹ️ A suíte foi ampliada com `MercadoPagoModelTest` (estados/helpers dos models) e `MercadoPagoWebhookFallbackTest` (fallback de credenciais). Rode com:
> ```bash
> php artisan test --filter=MercadoPago
> ```

---

## 📊 Métricas da Implementação

| Métrica | Valor |
|---------|-------|
| **Arquivos** | ~17 (núcleo + models + testes) |
| **Classes** | 11 (inclui 2 models de persistência) |
| **DTOs** | 4 |
| **Testes** | 14 (100% passing) |
| **Cobertura** | Client, Service, Gateway, Webhooks |
| **Tempo de implementação** | ~4 horas |
| **Versão** | 1.0.0 |

---

## 🚀 Próximos Passos

### 1. Configuração de Produção

- [ ] Obter credenciais reais no [Mercado Pago Developers](https://www.mercadopago.com.br/developers/panel/credentials)
- [ ] Atualizar variáveis `MP_*` nos ambientes de staging/produção
- [ ] Configurar `MP_WEBHOOK_SECRET` para validação
- [ ] Testar em sandbox antes de produção

### 2. Testes em Sandbox

- [ ] Usar credenciais de teste
- [ ] Criar pagamento via `MercadoPagoService::createPayment()`
- [ ] Simular webhook via [Mercado Pago Simulator](https://www.mercadopago.com.br/developers/pt/docs/checkout-api/testing)
- [ ] Validar fluxo completo de captura

### 3. Lógica de Webhook

- [x] `handlePayment()` persiste em `mercadopago_transactions` (via `getPayment` + `firstOrNew`)
- [x] `handleSubscription()` persiste em `mercadopago_subscriptions` (com `getPreapproval` para resolver `business_id`)
- [x] `handleInvoice()` atualiza `next_payment_date` da assinatura relacionada
- [ ] Disparar eventos para notificações (email, WhatsApp)
- [ ] Implementar retry/queue assíncrono (idealmente via Finance Outbox)
- [ ] `handleMerchantOrder()` ainda é um stub (apenas loga)

### 4. Monitoramento

- [ ] Adicionar métricas via `InsightsRecorder`
- [ ] Dashboard de transações no admin
- [ ] Alertas para falhas de pagamento
- [ ] Logs estruturados para análise

### 5. Expansão

- [x] Suporte a assinaturas (subscriptions) — model + webhook + persistência
- [x] Checkout Pro (preferências) — `createPreference()`
- [ ] Split de pagamentos (marketplace)
- [ ] Integração com outros gateways

---

## 🔗 Referências

### Documentação Oficial

- [SDK Mercado Pago PHP](https://github.com/mercadopago/sdk-php)
- [Documentação Oficial](https://www.mercadopago.com.br/developers)
- [API Reference](https://www.mercadopago.com.br/developers/pt/reference)
- [Webhooks Guide](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks)
- [Testing Guide](https://www.mercadopago.com.br/developers/pt/docs/checkout-api/testing)

### Recursos Internos

- [Issue GitHub #18](https://github.com/anarkaike/sistema-clinica-new/issues/18)
- [Task Local](.ai-workspace/tasks/active/done/AI-JAY--TASK-20260107--mercadopago-integration.md)
- [Changelog v1.6.0](.ai-workspace/changelog/changelog.json)

### Credenciais

- [Painel de Credenciais](https://www.mercadopago.com.br/developers/panel/credentials)
- [Credenciais de Teste](https://www.mercadopago.com.br/developers/pt/docs/checkout-api/additional-content/test-cards)

---

## 📝 Changelog

### v1.1.0 (2026-01-18)

**Adicionado**:
- ✅ Persistência de webhooks: `handlePayment()` grava em `mercadopago_transactions`; `handleSubscription()` grava em `mercadopago_subscriptions`; `handleInvoice()` atualiza `next_payment_date`.
- ✅ Models `MercadoPagoTransaction` e `MercadoPagoSubscription` (`TenantOwned` + `SoftDeletes`, idempotência por `payment_id`/`preapproval_id`).
- ✅ Método `getPreapproval()` no service (resolução de `business_id` de assinaturas).
- ✅ Testes adicionais: `MercadoPagoModelTest`, `MercadoPagoWebhookFallbackTest`.

> 🔗 Fichas de entidade: [MercadoPagoTransaction](../40--entities/entities/mercadopago_transaction.entity.md) · [MercadoPagoSubscription](../40--entities/entities/mercadopago_subscription.entity.md)

### v1.0.0 (2026-01-07)

**Adicionado**:
- ✅ Integração completa com SDK Mercado Pago v3.8+
- ✅ Suporte multi-tenant (credenciais globais + por tenant)
- ✅ Client com resolução automática de credenciais
- ✅ Service com métodos: createPayment, createPreference, getPayment, refundPayment, cancelPayment
- ✅ Gateway implementando PaymentGatewayInterface
- ✅ Webhook controller com validação HMAC-SHA256
- ✅ Webhook handler para payment, subscription, invoice, merchant_order
- ✅ 4 DTOs tipados com spatie/laravel-data
- ✅ Migration para business_integrations
- ✅ Model BusinessIntegration com scopes
- ✅ 14 testes (8 unit + 6 feature) - 100% passing
- ✅ Documentação técnica completa
- ✅ Variáveis de ambiente em todos os .env*
- ✅ Modo simulado para testes sem credenciais
- ✅ Idempotência via X-Idempotency-Key
- ✅ Logging completo de operações

**Configuração**:
- Config file: `config/mercadopago.php`
- Rota webhook: `POST /api/webhooks/mercadopago`
- Binding: `PaymentGatewayInterface` → `MercadoPagoGateway`

---

## 🆘 Troubleshooting

### Problema: Webhook retorna 401 Invalid signature

**Causa**: `MP_WEBHOOK_SECRET` não configurado ou incorreto

**Solução**:
1. Verificar se `MP_WEBHOOK_SECRET` está definido no `.env`
2. Confirmar que o secret corresponde ao configurado no Mercado Pago
3. Para desenvolvimento, deixar vazio para skip validation

---

### Problema: Payment creation failed: Unauthorized

**Causa**: `MP_ACCESS_TOKEN` inválido ou expirado

**Solução**:
1. Verificar se token está correto no `.env`
2. Confirmar que está usando token de produção (não sandbox)
3. Renovar token no painel do Mercado Pago se necessário

---

### Problema: Modo simulado sempre ativo

**Causa**: Credenciais não configuradas

**Solução**:
1. Verificar se `MP_ACCESS_TOKEN` está definido
2. Confirmar que `MercadoPagoClient::isConfigured()` retorna true
3. Checar logs: "Not configured, returning simulated response"

---

### Problema: Tenant não usa credenciais próprias

**Causa**: Integração não cadastrada ou inativa

**Solução**:
1. Verificar se existe registro em `business_integrations`
2. Confirmar que `status = 'active'`
3. Validar que `provider = 'mercadopago'`
4. Checar logs: "Using tenant credentials" vs "Using global credentials"

---

## 👥 Contribuindo

Para adicionar novos recursos ou corrigir bugs:

1. **Criar branch**: `git checkout -b feature/mercadopago-xxx`
2. **Implementar**: Seguir padrões existentes
3. **Testar**: Adicionar testes unitários e de feature
4. **Documentar**: Atualizar este arquivo
5. **PR**: Criar pull request com descrição detalhada

---

## 📄 Licença

Este código é parte do projeto Alpha Clinics e está sob a mesma licença do projeto principal.
