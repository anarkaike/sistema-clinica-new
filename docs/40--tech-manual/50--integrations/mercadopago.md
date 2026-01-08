# Integração Mercado Pago

> **Última atualização**: 2026-01-07  
> **Responsável**: AI-JAY

## 📋 Visão Geral

A integração com o Mercado Pago permite processar pagamentos de forma global no sistema, suportando tanto cobranças do SaaS (owner) quanto cobranças dos tenants para seus clientes.

### Características

- **Multi-tenant**: Suporte a credenciais globais e por tenant
- **SDK Oficial**: Usa `mercadopago/dx-php` v3.8+
- **Webhooks**: Recebimento de notificações de pagamento
- **Fallback**: Se tenant não tem credenciais, usa credenciais globais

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

### Estrutura de Diretórios

```
app/
├── Services/Integrations/MercadoPago/
│   ├── MercadoPagoClient.php          # Cliente com resolução de credenciais
│   ├── MercadoPagoService.php         # Serviço de alto nível
│   ├── MercadoPagoWebhookHandler.php  # Handler de webhooks
│   ├── DTOs/
│   │   ├── PaymentRequestData.php
│   │   ├── PaymentResponseData.php
│   │   ├── PreferenceData.php
│   │   └── WebhookPayloadData.php
│   └── Exceptions/
│       └── MercadoPagoException.php
├── Infrastructure/Finance/Gateways/
│   └── MercadoPagoGateway.php         # Implementa PaymentGatewayInterface
├── Http/Controllers/Api/Webhooks/
│   └── MercadoPagoWebhookController.php
└── Models/
    └── BusinessIntegration.php        # Credenciais por tenant
```

### Fluxo de Credenciais

```
┌─────────────────────────────────────────────────────────┐
│                 RESOLUÇÃO DE CREDENCIAIS                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. Verificar business_integrations                     │
│     └─ WHERE business_id = ? AND provider = 'mercadopago'│
│        AND status = 'active'                             │
│                                                          │
│  2. Se encontrou → usar credentials do tenant           │
│                                                          │
│  3. Se não encontrou → usar credenciais globais (.env)  │
│                                                          │
└─────────────────────────────────────────────────────────┘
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

## 🧪 Testes

### Executar Testes

```bash
# Testes unitários
vendor/bin/phpunit tests/Unit/Services/Integrations/MercadoPago/

# Testes de feature (webhooks)
vendor/bin/phpunit tests/Feature/Webhooks/MercadoPagoWebhookTest.php
```

### Cobertura

- `MercadoPagoClientTest`: 8 testes (resolução de credenciais)
- `MercadoPagoWebhookTest`: 6 testes (endpoint de webhook)

---

## 🔗 Referências

- [SDK Mercado Pago PHP](https://github.com/mercadopago/sdk-php)
- [Documentação Oficial](https://www.mercadopago.com.br/developers)
- [Issue GitHub #18](https://github.com/anarkaike/sistema-clinica-new/issues/18)
