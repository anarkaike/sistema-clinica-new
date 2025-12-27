# Entidade: Business Unit (Unidade/Filial)

> **Descrição Técnica**: Representa uma unidade física ou lógica da clínica (ex: "Matriz Centro", "Filial Shopping"). Permite segmentar agendamentos, configurações financeiras e estoques por localidade dentro do mesmo Tenant (`Business`).

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `business_units` |
| **Model Laravel** | `App\Models\BusinessUnit` |
| **Tenant Aware?** | ✅ Sim (Pertence a um Business) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `business_unit_id` |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  BusinessUnit }o--|| Business : "pertence a"
  BusinessUnit ||--o{ Appointment : "realiza"
  BusinessUnit ||--o{ Sale : "fatura"
  BusinessUnit ||--o{ BusinessUnitHour : "tem horários"
  BusinessUnit {
    bigint business_unit_id PK
    bigint business_id FK
    string name
    string email
    string phone
    string address
    string timezone
    time opening_time
    time closing_time
    string currency
    decimal tax_rate
  }
```

## 3. Regras de Negócio & Comportamento

### 3.1. Vinculação de Dados
- Quase todos os dados operacionais (`Appointment`, `Sale`, `Transaction`) são vinculados a uma `BusinessUnit` para relatórios segregados.
- Se a clínica só tem uma unidade, o sistema cria uma "Unidade Padrão" automaticamente ou usa a única existente.

### 3.2. Configurações Locais
- **Horário de Funcionamento**: Definido em `BusinessUnitHour` (ou campos simples na unit), sobrepõe configurações globais se existirem.
- **Fuso Horário (`timezone`)**: Crítico para agendamentos. Cada unidade pode estar em um fuso diferente.

## 4. Implementação Backend (Laravel)

### 4.1. Model & Traits
```php
// app/Models/BusinessUnit.php
class BusinessUnit extends Model
{
    use TenantOwned; // Filtra automaticamente pelo business_id do request
    use SoftDeletes;
    
    protected $primaryKey = 'business_unit_id';

    protected $fillable = [
        'business_id', 'name', 'address', 'timezone',
        'opening_time', 'closing_time',
        // ...
    ];

    public function business() { return $this->belongsTo(Business::class, 'business_id', 'business_id'); }
    public function businessUnitHours() { return $this->hasMany(BusinessUnitHour::class, 'business_unit_id'); }
}
```

## 5. Implementação Frontend (Inertia/Vue)

### 5.1. Types
```typescript
export interface BusinessUnit {
    business_unit_id: number;
    business_id: number;
    name: string;
    address: string;
    timezone: string;
    // ...
}
```

### 5.2. Contexto
- O frontend deve enviar `business_unit_id` em headers ou payloads quando a operação for específica de uma unidade (ex: criar agendamento).
