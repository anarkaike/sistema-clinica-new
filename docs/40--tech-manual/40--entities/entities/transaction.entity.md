# Entidade: Transaction (Pagamento/Movimentação)

> **Descrição Técnica**: Registra uma movimentação financeira efetiva, geralmente atrelada a uma `Sale` (Venda). Representa um pagamento recebido, um estorno ou uma despesa (se aplicável). É a base para o fluxo de caixa.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `transactions` |
| **Model Laravel** | `App\Models\Transaction` |
| **Tenant Aware?** | ✅ Sim (Pertence a um Business) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `transaction_id` |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Transaction }o--|| Sale : "paga (parcial ou total)"
  Transaction }o--|| Business : "pertence a"
  Transaction }o--|| BusinessUnit : "registrado em"
  Transaction {
    bigint transaction_id PK
    bigint business_id FK
    bigint business_unit_id FK
    bigint sale_id FK
    decimal amount
    string payment_method "credit_card, cash, pix, etc"
    bigint status_lookup_id FK "pago, pendente, cancelado"
    datetime transaction_date
    string external_payment_id "ID do gateway"
  }
```

## 3. Regras de Negócio & Comportamento

### 3.1. Relação com Venda
- Uma `Sale` pode ter múltiplas `Transactions` (ex: pagamento parcelado ou múltiplos métodos de pagamento).
- O somatório das transactions confirmadas define se a Sale está "Quitada".

### 3.2. Imutabilidade
- Transações financeiras não devem ser editadas livremente. Em caso de erro, recomenda-se estornar (criar transação negativa ou marcar como cancelada) e criar nova.

### 3.3. Auditoria
- Campos `created_by` e `updated_by` são cruciais para rastrear quem registrou o pagamento.

## 4. Implementação Backend (Laravel)

### 4.1. Model & Traits
```php
// app/Models/Transaction.php
class Transaction extends Model
{
    use TenantOwned;
    use SoftDeletes;
    
    protected $primaryKey = 'transaction_id';

    protected $fillable = [
        'business_id', 'business_unit_id', 'sale_id',
        'amount', 'payment_method', 'transaction_date',
        'external_payment_id',
        // ...
    ];
    
    protected $casts = [
        'amount' => 'decimal:2',
        'transaction_date' => 'datetime'
    ];

    public function sale() { return $this->belongsTo(Sale::class, 'sale_id', 'sale_id'); }
}
```

## 5. Implementação Frontend (Inertia/Vue)

### 5.1. Types
```typescript
export interface Transaction {
    transaction_id: number;
    sale_id: number;
    amount: number;
    payment_method: string;
    transaction_date: string;
    status_lookup_id?: number;
}
```

### 5.2. UI Components
- Geralmente exibido dentro do "Detalhe da Venda" ou em "Relatórios Financeiros".
- Modais de "Registrar Pagamento" criam registros nesta entidade.
