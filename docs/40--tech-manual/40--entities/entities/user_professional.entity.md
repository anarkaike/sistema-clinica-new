# Entidade: User Professional (Profissional de Saúde)

> **Descrição Técnica**: Extensão do `User` que contém dados específicos de profissionais de saúde (CRM, Especialidade, Bio). Diferente do `UserPatient`, um `User` pode ser `UserProfessional` e ter acesso ao sistema.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `user_professionals` |
| **Model Laravel** | `App\Models\UserProfessional` |
| **Tenant Aware?** | ✅ Sim (Vinculado a um Business) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `user_professional_id` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  UserProfessional |o--|| User : "estende"
  UserProfessional }o--|| Business : "atua em"
  UserProfessional ||--o{ Appointment : "realiza"
  UserProfessional ||--o{ ProfessionalService : "habilita"
  
  UserProfessional {
    bigint user_professional_id PK
    bigint user_id FK
    bigint business_id FK
    string council_number "CRM/CRO"
    string council_state "UF"
    string specialty_title
    text bio
    json color "Cor na agenda"
  }
```

## 3. Regras de Negócio

### 3.1. Vínculo User-Professional
- Um mesmo `User` (email) pode ser médico em várias clínicas. Ele terá um registro `user_professionals` para **cada** clínica onde atua como profissional, pois o CRM ou a Bio podem variar (ou simplesmente para manter isolamento de tenant).
- A cor da agenda é definida aqui.

## 4. Implementação Backend

### 4.1. Model
```php
class UserProfessional extends Model
{
    use TenantOwned;
    
    public function user() {
        return $this->belongsTo(User::class);
    }
    
    public function services() {
        return $this->hasMany(ProfessionalService::class);
    }
}
```
