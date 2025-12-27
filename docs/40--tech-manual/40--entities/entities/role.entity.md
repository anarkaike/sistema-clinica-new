# Entidade: Role (Papel/Função)

> **Descrição Técnica**: Define um conjunto de permissões agrupadas sob um nome (ex: "Médico", "Recepcionista", "Admin"). É atribuído aos usuários através da tabela `memberships`.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `roles`, `role_permissions` |
| **Model Laravel** | `App\Models\Role`, `App\Models\RolePermission` |
| **Tenant Aware?** | ❌ Não (Geralmente global/SaaS, mas verifique implementação específica) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `role_id` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Role ||--o{ Membership : "atribuído em"
  Role }o--o{ Permission : "possui (N:N)"
  Role {
    bigint role_id PK
    string role_name
    string slug
    string description
    boolean is_admin_saas "Super Admin do Sistema"
  }
```

## 3. Regras de Negócio & Comportamento

### 3.1. Papéis de Sistema vs. Customizados
- Alguns papéis podem ser fixos do sistema (SaaS) e imutáveis.
- O campo `is_admin_saas` indica privilégios totais sobre a plataforma, ignorando tenants.

### 3.2. Atribuição
- Um usuário tem um papel **por clínica** (definido no `Membership`). Ele pode ser "Admin" na Clínica A e "Médico" na Clínica B.

## 4. Implementação Backend (Laravel)

### 4.1. Model
```php
// app/Models/Role.php
class Role extends Model
{
    protected $primaryKey = 'role_id';
    
    protected $fillable = ['role_name', 'slug', 'is_admin_saas'];

    public function permissions() {
        return $this->belongsToMany(Permission::class, 'role_permissions', 'role_id', 'permission_id');
    }
}
```

## 5. Implementação Frontend
- O frontend recebe as `permissions` do usuário no bootstrap da aplicação (via Inertia Shared Props), baseadas no Role atual.
