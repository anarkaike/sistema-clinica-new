# Entidade: Plan & Subscription (Planos SaaS)

> **Descrição Técnica**: Gerencia os planos de assinatura do SaaS (`Plan`) e os módulos disponíveis em cada plano (`PlanModule`). Define limites de uso (ex: número de usuários, armazenamento) e ciclo de cobrança.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `plans`, `plan_modules` |
| **Model Laravel** | `App\Models\Plan`, `App\Models\PlanModule` |
| **Tenant Aware?** | ❌ Não (Global/Sistema) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `plan_id` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Plan ||--o{ Business : "assina"
  Plan ||--o{ PlanModule : "inclui"
  Plan ||--o{ PlanTranslation : "traduz"
  Plan {
    bigint plan_id PK
    string slug
    decimal price_monthly
    decimal price_yearly
    json limits "max_users, storage_gb"
    boolean is_active
    boolean is_public
  }
```

## 3. Regras de Negócio

### 3.1. Limites (Quotas)
- O campo `limits` (JSON) armazena as restrições técnicas do plano.
- Exemplo: `{"max_users": 5, "max_storage_gb": 10, "whatsapp_integration": false}`.
- Middleware ou Services devem verificar esses limites antes de criar recursos (`User`, `Doc`).

### 3.2. Ciclo de Vida
- Planos podem ser descontinuados (`is_active = false`), mas clínicas existentes mantêm o plano antigo (Legacy) até migrarem.

## 4. Implementação Backend

### 4.1. Model
```php
class Plan extends Model
{
    protected $casts = [
        'limits' => 'array',
        'price_monthly' => 'decimal:2'
    ];

    public function modules() {
        return $this->belongsToMany(Module::class, 'plan_modules');
    }
}
```
