# Entidade: Lookup (Dicionários de Dados)

> **Descrição Técnica**: Tabelas de domínio estático ou semi-estático usadas para preencher comboboxes e selects (ex: "Tipos de Logradouro", "Status de Agendamento", "Estados Civis").

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `lookups` |
| **Model Laravel** | `App\Models\Lookup` |
| **Tenant Aware?** | ⚠️ Híbrido (Geralmente Global, mas pode ter itens customizados por Tenant) |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Lookup ||--o{ Appointment : "status"
  Lookup ||--o{ Transaction : "status"
  
  Lookup {
    bigint lookup_id PK
    string type "appointment_status, marital_status"
    string key "confirmed, single"
    string value "Confirmado, Solteiro"
    string color "hex code"
    integer order
  }
```

## 3. Regras de Negócio

### 3.1. Imutabilidade de Chaves
- O código (`key`) é usado hard-coded no backend (`if status == 'confirmed'`). Portanto, usuários não podem editar chaves de lookups de sistema, apenas os rótulos (`value`) e cores.

### 3.2. Cache
- Altamente cacheável. Geralmente carregado no boot da aplicação frontend (`Inertia::share`).

## 4. Implementação Frontend
- Helper `useLookup('appointment_status')` retorna array filtrado e ordenado para uso em `<Select>`.

## 5. Cobertura de Testes

### 5.1. Backend (Laravel/PHPUnit)
**Feature Tests:**
- `tests/Feature/Api/LookupRequestValidationTest.php` - Validações de request (create/update)
- `tests/Feature/Api/LookupValidationExtendedTest.php` - Validações estendidas e unicidade
- `tests/Feature/Api/LookupControllerTest.php` - CRUD, filtros, paginação, ordenação, busca
- `tests/Feature/Api/LookupEdgeCasesTest.php` - Edge cases (metadata, color_hex, multi-tenant)
- `tests/Feature/Api/LookupConcurrencyTest.php` - Testes de concorrência
- `tests/Feature/Api/LookupPerformanceTest.php` - Testes de performance
- `tests/Feature/Api/LookupSecurityTest.php` - Testes de segurança

**Unit Tests:**
- `tests/Unit/Repositories/LookupRepositoryTest.php` - Repository (CRUD, edge cases)
- `tests/Unit/Policies/LookupPolicyTest.php` - Políticas de autorização
- `tests/Unit/Observers/LookupObserverTest.php` - Observers (invalidação de cache)

### 5.2. Frontend (Vue.js + TanStack Query/Vitest)
**API Layer:**
- `resources/js/modules/lookups/data/__tests__/api.spec.ts` - Funções de API (getLookupsByType, listLookups, listLookupsNoCache)

**Queries & Hooks:**
- `resources/js/modules/lookups/data/__tests__/queries.complete.spec.ts` - Queries completas (cache, idMode, sorting)
- `resources/js/modules/lookups/data/__tests__/queries.enabled.spec.ts` - Queries com enabled/disabled
- `resources/js/modules/lookups/data/__tests__/entityQueries.spec.ts` - Entity queries

**Mappers & Entity:**
- `resources/js/modules/lookups/__tests__/mappers.spec.ts` - Mappers (transformações de dados)
- `resources/js/modules/lookups/__tests__/entity.spec.ts` - Entity

### 5.3. E2E (Playwright)
- `tests/playwright/lookups/lookup-components.spec.ts` - Testes E2E de componentes que consomem lookups (filtros, selects)

**Cobertura Total:** ✅ Completa (Backend + Frontend + E2E)
