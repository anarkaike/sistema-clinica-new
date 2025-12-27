# Entidade: Sale Item (Item de Venda)

> **Descrição Técnica**: Detalha os produtos ou serviços incluídos em uma venda (`Sale`). Armazena o preço *no momento da venda* (snapshot), garantindo integridade histórica mesmo se o preço do serviço mudar depois.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `sale_items` |
| **Model Laravel** | `App\Models\SaleItem` |
| **Tenant Aware?** | ✅ Sim (Via Sale/Business) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `sale_item_id` |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  SaleItem }o--|| Sale : "compõe"
  SaleItem }o--|| Service : "referencia (opcional)"
  SaleItem ||--o{ Appointment : "gera (se for serviço)"
  SaleItem {
    bigint sale_item_id PK
    bigint sale_id FK
    bigint service_id FK "Nullable"
    integer quantity
    decimal unit_price
    decimal total_price
  }
```

## 3. Regras de Negócio & Comportamento

### 3.1. Snapshot de Preço
- `unit_price` e `total_price` são gravados no momento da venda.
- **NUNCA** use o preço da tabela `services` para calcular relatórios passados, use sempre `sale_items`.

### 3.2. Vínculo com Agendamento
- Se o item vendido for um serviço agendável, ele pode gerar um ou mais `Appointments`.
- O vínculo pode ser direto (1 item -> 1 appointment) ou pacote (1 item -> N appointments).

## 4. Implementação Backend (Laravel)

### 4.1. Model & Traits
```php
// app/Models/SaleItem.php
class SaleItem extends Model
{
    use SoftDeletes;
    
    protected $primaryKey = 'sale_item_id';

    protected $fillable = [
        'sale_id', 'service_id', 'quantity',
        'unit_price', 'total_price',
        'business_id', 'business_unit_id' // Denormalized for query perf
    ];
    
    public function sale() { return $this->belongsTo(Sale::class, 'sale_id', 'sale_id'); }
    public function service() { return $this->belongsTo(Service::class, 'service_id', 'service_id'); }
}
```

## 5. Implementação Frontend (Inertia/Vue)

### 5.1. Types
```typescript
export interface SaleItem {
    sale_item_id: number;
    sale_id: number;
    service_id?: number;
    quantity: number;
    unit_price: number;
    total_price: number;
    service?: Service; // Relation
}
```
