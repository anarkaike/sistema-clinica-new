# Convenções de Nomenclatura

> 📚 **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

## Backend (PHP/Laravel)

### Controllers

- **Padrão:** `{Entity}Controller`
- **Localização:** `app/Http/Controllers/Api/`
- **Exemplo:** `ServiceController`, `UserController`

### Models

- **Padrão:** `{Entity}` (singular, PascalCase)
- **Localização:** `app/Models/`
- **Exemplo:** `Service`, `User`, `Business`

### Resources

- **Padrão:** `{Entity}Resource`, `{Entity}Collection`
- **Localização:** `app/Http/Resources/`
- **Exemplo:** `ServiceResource`, `ServiceCollection`

### Requests

- **Padrão:** `{Entity}Request` (combina Store/Update)
- **Localização:** `app/Http/Requests/`
- **Exemplo:** `ServiceRequest`, `UserRequest`

### Policies

- **Padrão:** `{Entity}Policy`
- **Localização:** `app/Policies/`
- **Exemplo:** `ServicePolicy`, `UserPolicy`

### Factories

- **Padrão:** `{Entity}Factory`
- **Localização:** `database/factories/`
- **Exemplo:** `ServiceFactory`, `UserFactory`

### Migrations

- **Padrão:** `YYYY_MM_DD_HHMMSS_description.php`
- **Localização:** `database/migrations/`
- **Exemplo:** `2025_11_23_000130_create_procedures_tables.php`

## Frontend (TypeScript/Vue)

### Módulos

- **Padrão:** `modules/{entidade}/` (kebab-case)
- **Exemplo:** `modules/services/`, `modules/users/`

### Stores

- **Padrão:** `{entidade}.store.ts` (kebab-case)
- **Exemplo:** `services.store.ts`, `users.store.ts`

### Components

- **Padrão:** `{Entity}.vue` ou `List{Entity}.vue` (PascalCase)
- **Exemplo:** `ListServices.vue`, `ServiceForm.vue`

### Functions

- **Padrão:** `camelCase`
- **Exemplo:** `useListServices`, `selectList`

## Banco de Dados

### Tabelas

- **Padrão:** `snake_case`, plural
- **Exemplo:** `services`, `user_patients`

### Colunas

- **Padrão:** `snake_case`
- **Exemplo:** `business_id`, `created_at`

### Índices

- **Padrão:** `idx_{tabela}_{colunas}`
- **Exemplo:** `idx_services_business_id`, `idx_services_business_updated`

## Referências

- **Laravel Naming**: https://laravel.com/docs/eloquent#conventions

---

**Última atualização**: 2025-01-XX
