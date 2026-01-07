# Entity Blueprints

Os blueprints descrevem tudo que será gerado pelo comando `php artisan entity:scaffold`. Cada JSON em `./entities/` representa uma entidade completa (backend + frontend) e elimina decisões manuais: tipos, validações, sync, UI base e testes placeholders.

## Estrutura Geral (`entities/<slug>.json`)

```jsonc
{
  "$schema": "https://sistema-clinica.dev/schemas/entity-blueprint.json",
  "name": "Service",
  "slug": "services",
  "table": "services",
  "primary_key": "service_id",
  "business_scoped": true,
  "soft_deletes": true,
  "timestamps": true,
  "sync": {
    "enabled": true,
    "delta_columns": ["service_id as id", "deleted_at"],
    "scopes": ["forBusiness", "changedSince", "excludeIds", "onlyDeleted"]
  },
  "searchable": ["name", "code"],       // opcional
  "filterable": ["is_active", "business_id"], // opcional
  "fields": [
    {
      "name": "service_id",
      "type": "bigIncrements",
      "primary": true
    },
    {
      "name": "business_id",
      "type": "foreignId",
      "references": "businesses.business_id",
      "index": true
    },
    {
      "name": "price",
      "type": "decimal",
      "precision": 12,
      "scale": 2
    },
    {
      "name": "is_active",
      "type": "boolean",
      "default": true
    }
  ],
  "lookups": [
    { "name": "status", "source": "services", "column": "status_lookup_id" }
  ],
  "frontend": {
    "catalog_key": "services",
    "filters": ["status", "category"],
    "display": { "title": "name", "subtitle": "code" }
  }
}
```

> 🔁 O comando usa estes dados para gerar migrations, models, policies, controllers, resources/collections, factories, seeders, observers/providers, rotas, módulos Vue/TS e testes placeholders. Ajuste sempre o blueprint antes de rodar o scaffold.

## Campos e propriedades suportadas

- `name` (Studly, singular) e `slug` (plural snake/kebab): base de nomes para classes, rotas e módulos.
- `table`: nome real da tabela; `primary_key`: PK customizada.
- `business_scoped` (bool): se true, aplica `TenantOwned`, policy com EnforcesTenantOwnership e regras de business_id.
- `soft_deletes`, `timestamps`: habilitam blocos na migration e traits no model.
- `sync`: 
  - `enabled`: gera endpoint `sync`.
  - `delta_columns`: colunas retornadas no payload `deleted` (usadas em performSync).
  - `scopes`: scopes expostos no controller (default: forBusiness, changedSince, excludeIds, onlyDeleted).
- `searchable`: array de colunas para search no controller e, opcionalmente, scopeSearch no model.
- `filterable`: array de colunas expostas em filterableBy.
- `fields`: cada campo aceita:
  - `name`, `type` (Schema Builder: string, text, json, integer, bigIncrements, foreignId, decimal, float, boolean, date, datetime, timestamp, uuid, id, etc.)
  - Flags: `primary`, `nullable`, `default`, `unique`, `index`
  - `references`: "tabela.coluna" para foreignId (gera `exists` e index)
  - `precision`, `scale` (para decimal/float), `length` (para string)
  - Opcional: `cast` (override), `validation` (custom rule string para requests)
- `lookups`: lista de lookups (ex.: `{ name: "status", source: "services", column: "status_lookup_id" }`) para gerar helpers de options.
- `frontend`:
  - `catalog_key`: chave do catálogo/IndexedDB.
  - `filters`: filtros exibidos/transformados em UI/utils.
  - `display`: `title`/`subtitle` padrões para UI.

## Como o comando utiliza o blueprint

- Model: PK, traits (SoftDeletes, SyncScopes, TenantOwned se business_scoped), fillable, casts (decimais com escala, booleans, datetimes). Opcional gerar scopeSearch se `searchable`.
- Request: commonRules a partir dos tipos (string/number/bool/date), `exists` para foreignId/references, `unique` em store, `Rule::unique()->ignore` em update, business_id obrigatório se business_scoped.
- Policy: se business_scoped, aplica EnforcesTenantOwnership (view/update/delete/create amarrados ao tenant); senão permissiva.
- Controller: ResourceController + SyncableController; `sync` usa delta_columns e scopes do blueprint; searchableBy/filterableBy vindos de `searchable`/`filterable`.
- Migration: tipos e modificadores (nullable, default, unique/index, precision/scale/length), timestamps/soft deletes opcionais.
- Observer: preenche created_by/updated_by/deleted_by via auth()->id().
- Rotas: apiResource + POST /sync; arquivo em routes/generated/<slug>.php.
- Frontend: keys/api/queries/lookups/catalog/domain/validation/utils/UI básica; normalização mapeia PK custom para `id`.
- Testes: placeholders para data/lookups/catalog/utils/domain/UI.

## Exemplos rápidos

### Exemplo 1: Serviço com preço decimal e lookup
- Campos: `price` decimal(12,2), `status_lookup_id` foreignId->lookups.
- Sync: delta_columns `["service_id as id", "deleted_at"]`.
- Searchable: `["name","code"]`; Filterable: `["is_active","status_lookup_id"]`.
- Resultado: controller com scopes, sync, filterable/searchable; requests com `exists` para FK; model com casts decimal:2; frontend com lookups e filtro básico.

### Exemplo 2: Produto simples (products)
- Campos: PK `product_id`, `business_id` foreignId, `name`, `sku` unique opcional, `price` decimal(12,2), `is_active` boolean.
- business_scoped true → policy com EnforcesTenantOwnership, TenantOwned no model, requests exigem business_id.
- Sync habilitado com delta em `product_id as id`.

## Fluxo recomendado

1. Edite o JSON do blueprint com tudo que a entidade precisa (campos, sync, search/filter, frontend).
2. Rode `php artisan entity:scaffold <slug> --dry-run` para ver o plano.
3. Rode sem `--dry-run` para gerar os arquivos.
4. Ajuste UI/tests e regras específicas (se necessário).
5. Execute testes/lint antes do PR: `php artisan test` e `npm run test`.
