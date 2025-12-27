# Entidade: Membership (Membros/Acessos)

> **Descrição Técnica**: A tabela `memberships` é o pivô central do sistema de multi-tenancy. Ela conecta um `User` (autenticação global) a um `Business` (Tenant) e define seu `Role` (permissões). Sem um registro nesta tabela, um usuário não tem acesso a nenhuma clínica.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `memberships` |
| **Model Laravel** | `App\Models\Membership` |
| **Tenant Aware?** | ✅ Sim (Pertence a uma clínica e usuário) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `membership_id` |
| **Timestamps** | `created_at`, `updated_at`, `deleted_at` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Membership }o--|| Business : "pertence a"
  Membership }o--|| User : "concede acesso a"
  Membership }o--|| Role : "define perfil"
  Membership }o--|| BusinessUnit : "vinculado a (opcional)"
  Membership {
    bigint membership_id PK
    bigint user_id FK
    bigint business_id FK
    bigint role_id FK
    bigint business_unit_id FK "Nullable"
    string status "active, inactive, invited"
    timestamp created_at
  }
```

## 3. Regras de Negócio & Comportamento

### 3.1. Escopo de Acesso
- **Um Usuário, Múltiplos Tenants**: Um mesmo `user_id` pode ter múltiplos registros em `memberships` (um para cada clínica que trabalha/frequenta).
- **Unicidade**: O par `(user_id, business_id)` deve ser único (exceto se soft deleted).
- **Papel (Role)**: Cada membership define UM papel principal (`role_id`). Permissões granulares vêm deste papel.

### 3.2. Status
- `active`: Acesso permitido.
- `inactive`: Acesso revogado (ex-funcionário).
- `invited`: Convite enviado, aguardando aceite do usuário.

### 3.3. Vínculo com Unidade (Business Unit)
- O campo `business_unit_id` é opcional.
- Se preenchido, restringe (ou prioriza) o acesso do usuário àquela unidade específica.
- Se nulo, o usuário pode ter acesso global na clínica (dependendo das permissões).

## 4. Implementação Backend (Laravel)

### 4.1. Model & Traits
```php
// app/Models/Membership.php
class Membership extends Model
{
    use SoftDeletes;
    // Não usa TenantOwned da forma tradicional pois É o elo do tenant
    
    protected $primaryKey = 'membership_id';

    protected $fillable = [
        'user_id',
        'business_id',
        'business_unit_id',
        'role_id',
        'status',
        // ...
    ];

    public function user() { return $this->belongsTo(User::class, 'user_id', 'id'); }
    public function business() { return $this->belongsTo(Business::class, 'business_id', 'business_id'); }
    public function role() { return $this->belongsTo(Role::class, 'role_id', 'id'); }
}
```

### 4.2. Escopos Importantes
- **Active Only**: `scopeActive($query)` para filtrar apenas membros ativos.
- **By User**: Filtrar todas as clínicas de um usuário.

## 5. Implementação Frontend (Inertia/Vue)

> [!TIP]
> No frontend, o `membership` atual geralmente é carregado na sessão/global state ao selecionar a clínica.

### 5.1. Types
```typescript
export interface Membership {
    membership_id: number;
    user_id: number;
    business_id: number;
    role_id: number;
    status: 'active' | 'inactive' | 'invited';
    role?: Role;
    business?: Business;
}
```

### 5.2. Uso Comum
- **Troca de Clínica**: Listar memberships do usuário para permitir switch de contexto.
- **Gestão de Equipe**: CRUD de memberships para adicionar/remover funcionários.
