# Entity Blueprints

As blueprints descrevem tudo o que deve ser gerado pelo comando `php artisan entity:scaffold`. Cada arquivo JSON em `./entities/` representa uma entidade completa (backend + frontend).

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
    }
  ],
  "lookups": [
    { "name": "status", "source": "services", "column": "status_lookup_id" }
  ],
  "frontend": {
    "catalog_key": "services",
    "filters": ["status", "category"],
    "display": {
      "title": "name",
      "subtitle": "code"
    }
  }
}
```

> 🔁 O comando usará esses dados para gerar migrations, models, policies, controllers, recursos, factories, seeders, rotas, arquivos Vue/TS, testes e documentação básica. Ajuste sempre o blueprint antes de rodar o scaffold.

## Convenções

1. **Nome/Slug**
   - `name`: singular em Studly (`Service`).
   - `slug`: plural kebab/snake a ser usado em rotas e módulos (`services`).
2. **Tabela/Chaves**
   - `table`: nome real na base.
   - `primary_key`: coluna usada no backend (pode diferir de `id`).
3. **Escopo multi-tenant**
   - `business_scoped: true` força inclusão de `business_id`, traits `SyncScopes` e `TenantOwned`, filtros e policies.
4. **Campos**
   - `type` segue verbs do Schema Builder (`string`, `text`, `json`, `integer`, `foreignId`).
   - Flags opcionais: `nullable`, `default`, `unique`, `index`, `casts`, `validation`.
5. **Front-end**
   - `frontend.catalog_key`: chave usada pelo catálogo/IndexedDB.
   - `frontend.filters`: filtros exibidos na UI.
   - `frontend.validation`: overrides para o schema Zod.
6. **Sync**
   - `sync.enabled`: gera endpoint `sync`.
   - `sync.delta_columns`: colunas retornadas no payload `deleted`.
   - `sync.scopes`: scopes expostos pelo controller (padronizados em `SyncableController`).

## Fluxo recomendado

1. Crie/atualize o blueprint JSON com todos os campos.
2. Rode `php artisan entity:scaffold <slug>` (ou `--dry-run` para conferir o plano).
3. Ajuste manualmente pontos específicos (regras de negócio, UI customizada) se necessário.
4. Execute `npm run ai:lint-docs && npm run test` antes do PR.
