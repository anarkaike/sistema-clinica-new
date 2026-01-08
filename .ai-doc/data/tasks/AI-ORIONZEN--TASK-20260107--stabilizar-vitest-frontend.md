---
type: task
status: in_progress
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-07
epic_id: EPIC-ai-kernel-hardening
---

# Estabilizar Sensores Frontend (Vitest)

> **Criado em**: 2026-01-07 | **Solicitante**: Junio Vitorino  
> **Resumo**: Corrigir as falhas massivas detectadas pelo piloto "frontend_feature" da matriz de sensores proativos (Vitest) para que os sensores obrigatórios possam voltar a bloquear regressões antes do handover.

## 📜 Histórico de Alterações
- 2026-01-07 — AI-ORIONZEN — Task criada a partir do piloto de sensores proativos com Vitest falhando (bundle `frontend_feature`).
- 2026-01-07 — AI-JAY — Normalização das seções obrigatórias para atender ao lint report e registrar o plano de estabilização.

## 🎯 Objetivo
Restabelecer os sensores Vitest para que `npm run test` / `npm run test:changed` possam rodar no CI e nos sensores proativos sem quedas, mantendo mocks consistentes (traduções, HTTP, uploads) e garantindo isolamento das suites Vue/Pinia.

## Contexto
Durante a execução do piloto de qualidade proativa (07/01) os sensores obrigatórios `npm run test` e `npm run test:changed` falharam com 58 arquivos / 117 testes. As falhas são anteriores à task atual (dívidas herdadas) e impedem que entregas frontend cumpram o protocolo de sensores. Os principais problemas observados:

- Specs de `resources/js/modules/service_categories/ui/__tests__/ServiceCategoryList.spec.ts` quebrando por falta de traduções `settings.proceduresCategory.*`.
- Fluxos que dependem de servidor local em `localhost:3000` (`GeneralSettingsTab.onColorChange`, `FieldUpload.auto` etc.) retornando `ECONNREFUSED`.
- Casos que usam upload ou APIs reais sem mocks (ex.: `FieldUpload` enviando para `/v1/uploads`).
- Warnings constantes de Pinia / Vue por instâncias duplicadas ao rodar suites em série.

## 🗺️ Mapa de Contexto
- Logs completos: vide execuções `npm run test` (PHPUnit) e `npm run test` (Vitest) realizadas em 2026-01-07 — dumps completos abaixo.
- Sensores matriz: `.ai-doc/data/quality/sensors-matrix.json` (`frontend_feature` e `release_bundle`).
- Specs afetados (principais):
  - `resources/js/modules/service_categories/ui/__tests__/ServiceCategoryList.spec.ts`
  - `resources/js/Pages/NewPages/Settings/tabs/__tests__/GeneralSettingsTab.onColorChange.spec.ts`
  - `resources/js/components/forms/__tests__/FieldUpload.auto.spec.ts`
  - `resources/js/components/forms/__tests__/FieldUpload.manual.spec.ts`
  - `resources/js/Pages/NewPages/Settings/__tests__/SettingsPage.urlSync.spec.ts`
  - `resources/js/Pages/Users/__tests__/Edit.submit.fail.spec.ts`
  - Suites que dependem de `Intlify` keys novas e estrutura de Pinia isolada.

## 🛠 Plano de Implementação
1. Categorizar as falhas (traduções ausentes, APIs externas, Pinia duplicada, uploads reais) e definir mocks globais.
2. Aplicar fixtures/mocks compartilhados para traduções (`settings.proceduresCategory.*`), HTTP (`fetch/axios`), storage e upload.
3. Adicionar utilitário de bootstrap para testes Vue/Pinia isolados, garantindo reset entre specs.
4. Documentar no README/Vitest guidelines como subir dependências locais e como rodar sensores em modo `frontend_feature`.
5. Rodar `npm run test` e `npm run test:changed`, anexando os logs verdes.

## ✅ Checklist
- [ ] Categorizar falhas por tipo e registrar no README dos sensores.
- [ ] Criar mocks globais para traduções/settings e storage.
- [ ] Mockar chamadas HTTP/Upload utilizadas nos specs listados.
- [ ] Garantir instâncias únicas de Pinia/Vue em cada suite.
- [ ] Rodar `npm run test` e `npm run test:changed` com saída verde e anexar logs/artifacts.
- [ ] Atualizar sensores-matrix para reabilitar `frontend_feature`.

## 📂 Evidências e Logs Centralizados (2026-01-07)
### 1. Backend — `php artisan test`
> Fonte: `test_failures.txt`

<details>
<summary>Cli dump completo</summary>

```text
```text
   PASS  Tests\Feature\Api\AnamnesisQuestionScopeControllerTest
  ✓ index filters by business id                                         0.91s  
  ✓ store creates anamnesis question scope                               0.18s  
  ✓ update modifies anamnesis question scope                             0.16s  
  ✓ delete removes anamnesis question scope                              0.15s  
  ✓ show returns anamnesis question scope                                0.17s  

   PASS  Tests\Feature\Api\ApiKeyControllerTest
  ✓ index filters by business id                                         0.16s  
  ✓ index supports search                                                0.15s  
  ✓ store creates api key                                                0.16s  
  ✓ update modifies api key                                              0.14s  
  ✓ delete removes api key                                               0.14s  
  ✓ show returns api key                                                 0.14s  
  ✓ sync returns changed and deleted api keys                            0.15s  
  ✓ store rejects without name                                           0.14s  
  ✓ store rejects name too long                                          0.14s  
  ✓ store rejects invalid business id                                    0.15s  
  ✓ store rejects invalid scopes                                         0.14s  
  ✓ update rejects invalid expires at                                    0.14s  
  ✓ update rejects invalid revoked at                                    0.14s  
  ✓ update rejects nonexistent business id                               0.14s  
  ✓ index requires authentication                                        0.07s  
  ✓ index filters by authenticated user business                         0.15s  
  ✓ show blocks access to other business api key                         0.14s  
  ✓ store blocks creation without membership                             0.16s  
  ✓ update blocks update of other business api key                       0.15s  
  ✓ delete blocks deletion of other business api key                     0.14s  
  ✓ user without membership cannot access api keys                       0.17s  
  ✓ store generates secret automatically when not provided               0.15s  
  ✓ store generates last four correctly                                  0.16s  
  ✓ store sets default scopes when not provided                          0.16s  
  ✓ store uses provided scopes when present                              0.17s  
  ✓ store encrypts secret before saving                                  0.15s  
  ✓ store returns plain text secret in response                          0.16s  
  ✓ update does not regenerate secret                                    0.15s  
  ✓ show returns 404 for nonexistent api key                             0.14s  
  ✓ show returns 404 for other business api key                          0.14s  
  ✓ update returns 404 for nonexistent api key                           0.14s  
  ✓ delete returns 404 for nonexistent api key                           0.14s  
  ✓ sync returns only changed since timestamp                            1.14s  
  ✓ sync returns only deleted since timestamp                            1.14s  
  ✓ sync excludes provided ids                                           0.13s  
  ✓ sync works with null updated since                                   0.12s  
  ✓ delete performs soft delete                                          0.13s  
  ✓ index does not return deleted keys by default                        0.13s  
  ✓ index returns deleted keys with only deleted scope                   0.14s  
  ✓ sync includes deleted keys in deleted array                          0.14s  
  ✓ index supports pagination                                            0.18s  
  ✓ index supports ordering                                              0.16s  
  ✓ index supports multiple filters                                      0.16s  
  ✓ index handles empty results                                          0.79s  
  ✓ store handles special characters in name                             0.40s  
  ✓ store handles unicode in name                                        0.27s  
  ✓ store handles max length name                                        0.16s  
  ✓ update handles partial updates                                       0.15s  
  ✓ update handles revoking key                                          0.16s  
  ✓ update handles unrevoking key                                        0.16s  
  ✓ update handles setting expiration                                    0.15s  
  ✓ update handles removing expiration                                   0.15s  
  ✓ index filters by created at range                                    0.16s  
  ✓ index filters by name exact match                                    0.16s  
  ✓ store rejects empty name string                                      0.15s  
  ✓ store rejects name with only whitespace                              0.15s  
  ✓ update rejects empty name string                                     0.15s  
  ✓ store handles large scopes array                                     0.16s  
  ✓ update handles large scopes array                                    0.14s  
  ✓ store handles future expiration date                                 0.14s  
  ✓ store handles past expiration date                                   0.14s  
  ✓ sync handles empty exclude ids                                       0.15s  
  ✓ sync handles large exclude ids array                                 0.18s  
  ✓ index returns correct meta information                               0.18s  
  ✓ show returns complete resource structure                             0.16s  
  ✓ delete returns correct response structure                            0.16s  
  ✓ store creates with all optional fields                               0.21s  
  ✓ update handles all fields simultaneously                             0.19s  
  ✓ index handles search with no results                                 0.16s  
  ✓ index handles case insensitive search                                0.16s  
  ✓ exposed scopes returns correct array                                 0.14s  
  ✓ searchable by returns name field                                     0.14s  
  ✓ filterable by returns correct fields                                 0.13s  
  ✓ get default admin scopes returns complete list                       0.13s  
  ✓ get default admin scopes are used when no scopes provided            0.15s  
  ✓ searchable by allows searching by name                               0.15s  
  ✓ filterable by allows filtering by business id                        0.16s  
  ✓ filterable by allows filtering by created at                         0.16s  
  ✓ store handles sql injection attempt in name                          0.14s  
  ✓ store handles xss attempt in name                                    0.14s  
  ✓ update handles null scopes explicitly                                0.14s  
  ✓ store handles negative business id                                   0.17s  
  ✓ store handles zero business id                                       0.16s  
  ✓ store handles invalid date format for expires at                     0.16s  
  ✓ store handles far future date                                        0.19s  
  ✓ store handles far past date                                          0.18s  
  ✓ index handles very large page number                                 0.15s  
  ✓ index handles negative page number                                   0.15s  
  ✓ show handles non existent id with sql injection                      0.17s  

   PASS  Tests\Feature\Api\AppointmentIntegrationControllerTest
  ✓ index filters by business id                                         0.43s  
  ✓ store creates appointment integration                                0.26s  
  ✓ update modifies appointment integration                              0.25s  
  ✓ delete removes appointment integration                               0.24s  
  ✓ show returns appointment integration                                 0.23s  

   PASS  Tests\Feature\Api\AppointmentIntegrationSyncTest
  ✓ sync returns all integrations when no updated since                  0.20s  
  ✓ sync returns only changed integrations after updated since           0.19s  
  ✓ sync excludes specified ids                                          0.20s  
  ✓ sync returns deleted integrations                                    0.19s  
  ✓ sync filters by business id                                          0.22s  
  ✓ sync requires authentication                                         0.10s  
  ✓ sync requires business id                                            0.15s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\AppointmentSyncTest
  ✓ sync returns all appointments when no updated since                  0.21s  
  ✓ sync returns only changed appointments after updated since           0.19s  
  ✓ sync excludes specified ids                                          0.19s  
  ✓ sync returns deleted appointments                                    0.20s  
  ✓ sync filters by business id                                          0.88s  
  ✓ sync requires authentication                                         0.32s  
  ✓ sync requires business id                                            0.29s  
  ✓ sync handles empty results                                           0.18s  
  ✓ sync returns server time                                             0.16s  
  ✓ sync combines updated since and exclude ids                          0.22s  

   PASS  Tests\Feature\Api\AuthControllerExpandedTest
  ✓ token returns membership data with business and unit                 0.19s  
  ✓ token with x business id header selects specific membership          0.17s  
  ✓ token without x business id uses most recent membership              0.16s  
  ✓ token returns null business when user has no membership              0.13s  
  ✓ token validates email format                                         0.08s  
  ✓ token validates password min length                                  0.08s  
  ✓ token validates required fields                                      0.07s  
  ✓ token returns 401 for nonexistent user                               0.08s  
  ✓ token returns 401 for wrong password                                 0.14s  
  ✓ token returns expires at timestamp                                   0.18s  
  ✓ logout revokes current token                                         0.11s  
  ✓ logout requires authentication                                       0.07s  
  ✓ logout does not affect other tokens                                  0.11s  
  ✓ session returns 401 when unauthenticated                             0.08s  
  ✓ session returns context with x business id header                    0.14s  
  ✓ session returns most recent membership without header                0.14s  
  ✓ session returns null when user has no membership                     0.12s  
  ✓ session includes all membership relationships                        0.15s  

   PASS  Tests\Feature\Api\BusinessControllerTest
  ✓ index returns businesses                                             0.16s  
  ✓ store creates business                                               0.14s  
  ✓ update merges colors associatively                                   0.14s  
  ✓ update replaces sequential arrays in colors                          0.26s  
  ✓ update merges images associatively                                   0.21s  
  ✓ update without colors or images preserves existing                   0.15s  
  ✓ show returns business                                                0.17s  
  ✓ delete removes business                                              0.15s  
  ✓ validation requires name on create                                   0.15s  
  ✓ search filters by name                                               0.16s  
  ✓ cross tenant returns 404 not 403                                     0.16s  
  ✓ update handles empty colors update                                   0.15s  
  ✓ update handles empty images update                                   0.15s  
  ✓ update handles deeply nested colors                                  0.16s  
  ✓ update handles complex images structure                              0.14s  
  ✓ validation requires market vertical id on create                     0.14s  
  ✓ validation requires plan id to be integer when provided              0.14s  
  ✓ validation accepts omitted plan id                                   0.15s  
  ✓ search filters by slug                                               0.14s  
  ✓ cannot access deleted business                                       0.15s  
  ✓ index excludes deleted businesses                                    0.14s  
  ✓ update preserves existing colors when not provided                   0.15s  
  ✓ update preserves existing images when not provided                   0.14s  
  ✓ update with only name does not use service                           0.14s  

   WARN  Tests\Feature\Api\BusinessUnitControllerTest
  ✓ index returns business units                                         0.17s  
  ✓ store creates business unit                                          0.14s  
  ✓ store requires unique email                                          0.14s  
  ✓ show returns business unit                                           0.15s  
  ✓ update modifies business unit                                        0.14s  
  ✓ update syncs business unit hours                                     0.14s  
  ✓ update removes hours not in request                                  0.14s  
  ✓ delete removes business unit                                         0.15s  
  ✓ search filters by term                                               0.14s  
  ✓ search filters by email                                              0.14s  
  ✓ validation requires name                                             0.14s  
  ✓ validation requires email                                            0.15s  
  ✓ validation requires timezone                                         0.13s  
  ✓ validation requires currency                                         0.13s  
  ✓ validation requires business id on create                            0.14s  
  ✓ cross tenant returns 404 not 403                                     0.16s  
  ✓ includes business unit hours when requested                          0.20s  
  ✓ filter by name                                                       0.16s  
  ✓ filter by business id                                                0.16s  
  ✓ search by phone                                                      0.15s  
  ✓ search by address                                                    0.14s  
  ✓ update without hours preserves existing hours                        0.14s  
  ✓ validation rejects invalid email format                              0.73s  
  ✓ validation accepts any timezone string                               0.34s  
  ✓ validation accepts any currency string                               0.24s  
  - update validation rejects invalid email format when provided → Emai… 0.17s  
  ✓ cannot access deleted unit                                           0.16s  
  ✓ index excludes deleted units                                         0.15s  
  ✓ update hours with invalid day of week                                0.15s  

   PASS  Tests\Feature\Api\BusinessUnitHourSyncTest
  ✓ sync returns all hours when no updated since                         0.18s  
  ✓ sync returns only changed hours after updated since                  0.14s  
  ✓ sync excludes specified ids                                          0.14s  
  ✓ sync filters by business id                                          0.14s  
  ✓ sync requires authentication                                         0.08s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.15s  

   PASS  Tests\Feature\Api\BusinessUpdateColorsTest
  ✓ can update business colors with nested properties                    0.15s  
  ✓ partial update preserves other colors                                0.13s  

   PASS  Tests\Feature\Api\CalendarIntegrationControllerTest
  ✓ index filters by business id                                         0.26s  
  ✓ store creates calendar integration                                   0.19s  
  ✓ update modifies calendar integration                                 0.16s  
  ✓ delete removes calendar integration                                  0.23s  
  ✓ show returns calendar integration                                    0.18s  

   PASS  Tests\Feature\Api\CalendarIntegrationSyncTest
  ✓ sync returns all integrations when no updated since                  0.15s  
  ✓ sync returns only changed integrations after updated since           0.14s  
  ✓ sync excludes specified ids                                          0.15s  
  ✓ sync returns deleted integrations                                    0.14s  
  ✓ sync filters by business id                                          0.14s  
  ✓ sync requires authentication                                         0.07s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.13s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.14s  

   WARN  Tests\Feature\Api\Integrations\EvolutionMessageControllerTest
  - send text persists message and uses idempotency header → Spatie Lar… 0.08s  
  - send media persists message with caption and filename → Spatie Lara… 0.07s  

   PASS  Tests\Feature\Api\LookupConcurrencyTest
  ✓ concurrent updates to same lookup                                    0.19s  
  ✓ concurrent creates with same type value                              0.16s  
  ✓ concurrent deletes                                                   0.15s  
  ✓ concurrent reads during update                                       0.18s  
  ✓ transaction isolation                                                0.14s  
  ✓ race condition in unique validation                                  0.13s  
  ✓ concurrent filter operations                                         0.18s  

   PASS  Tests\Feature\Api\LookupControllerTest
  ✓ index returns all lookups                                            0.15s  
  ✓ index returns no matches for missing type filter                     0.13s  
  ✓ store creates lookup                                                 0.14s  
  ✓ store requires authentication                                        0.08s  
  ✓ update modifies lookup                                               0.16s  
  ✓ update returns 404 for missing lookup                                0.14s  
  ✓ delete removes lookup                                                0.15s  
  ✓ delete returns 404 for missing lookup                                0.16s  
  ✓ show returns lookup                                                  0.15s  
  ✓ index filters by type                                                0.14s  
  ✓ index filters by is active true                                      0.15s  
  ✓ index filters by is active false                                     0.14s  
  ✓ index filters by type and is active                                  0.14s  
  ✓ index searches by label                                              0.14s  
  ✓ index searches by value                                              0.15s  
  ✓ index searches with special characters                               0.14s  
  ✓ index paginates results                                              0.15s  
  ✓ index honors limit parameter                                         0.15s  
  ✓ index returns second page                                            0.15s  
  ✓ index handles invalid page number                                    0.13s  
  ✓ index returns 401 without token                                      0.07s  
  ✓ show returns 404 for missing lookup                                  0.15s  
  ✓ index sorts by display order ascending                               0.14s  
  ✓ index sorts by display order descending                              0.14s  
  ✓ index sorts by label                                                 0.15s  
  ✓ index combines filter search and sort                                0.14s  
  ✓ index combines filters search sort and pagination metadata           0.14s  
  ✓ index returns validation error for invalid sort field                0.13s  
  ✓ index returns filtered results when filter applied                   0.15s  

   PASS  Tests\Feature\Api\LookupEdgeCasesTest
  ✓ create with complex metadata                                         0.16s  
  ✓ create with different color hex formats                              0.18s  
  ✓ update partial fields                                                0.14s  
  ✓ search with special characters                                       0.14s  
  ✓ search with sql injection attempt                                    0.14s  
  ✓ lookups are global not filtered by business                          0.74s  
  ✓ create with empty metadata                                           0.47s  
  ✓ create without color hex                                             0.25s  
  ✓ display order can be zero                                            0.17s  
  ✓ display order cannot be negative                                     0.15s  
  ✓ combined filters with search                                         0.16s  

   PASS  Tests\Feature\Api\LookupPerformanceTest
  ✓ index performance with many lookups                                  0.78s  
  ✓ get lookups by type performance                                      0.43s  
  ✓ pagination performance with many lookups                             1.28s  
  ✓ search performance with many lookups                                 0.70s  
  ✓ filter by type performance                                           0.74s  
  ✓ combined filters performance                                         0.28s  
  ✓ no n plus one queries                                                0.18s  
  ✓ large dataset pagination performance                                 0.86s  

   PASS  Tests\Feature\Api\LookupRequestValidationTest
  ✓ store requires type field                                            0.15s  
  ✓ store requires value field                                           0.14s  
  ✓ store requires label field                                           0.15s  
  ✓ store requires display order field                                   0.14s  
  ✓ store rejects negative display order                                 0.14s  
  ✓ store requires is active field                                       0.14s  
  ✓ store rejects type exceeding max length                              0.13s  
  ✓ store accepts type at max length                                     0.14s  
  ✓ store rejects invalid hex color format                               0.14s  
  ✓ store rejects invalid metadata type                                  0.14s  
  ✓ store rejects value exceeding max length                             0.13s  
  ✓ store accepts value at max length                                    0.14s  
  ✓ store rejects label exceeding max length                             0.14s  
  ✓ store accepts label at max length                                    0.13s  
  ✓ store rejects color hex exceeding max length                         0.13s  
  ✓ store accepts color hex at max length                                0.14s  
  ✓ store rejects non string type                                        0.15s  
  ✓ store rejects non string value                                       0.13s  
  ✓ store rejects non string label                                       0.13s  
  ✓ store rejects non integer display order                              0.15s  
  ✓ store rejects non boolean is active                                  0.14s  
  ✓ store allows duplicate type with different values                    0.19s  
  ✓ store allows duplicate value when type differs                       0.18s  
  ✓ store rejects duplicate type value combination                       0.16s  
  ✓ update allows same type and value for same record                    0.15s  
  ✓ update rejects duplicate type from other record                      0.14s  
  ✓ update allows duplicate value when type differs                      0.16s  
  ✓ update rejects duplicate type value combination                      0.14s  
  ✓ store accepts valid json metadata                                    0.14s  
  ✓ store accepts null metadata                                          0.14s  
  ✓ store accepts valid hex color                                        0.15s  
  ✓ store accepts missing color hex                                      0.14s  

   PASS  Tests\Feature\Api\LookupSecurityTest
  ✓ sql injection in type field                                          0.18s  
  ✓ sql injection in value field                                         0.14s  
  ✓ sql injection in label field                                         0.73s  
  ✓ xss in label field                                                   0.34s  
  ✓ unauthorized access without token                                    0.18s  
  ✓ unauthorized access with invalid token                               0.10s  
  ✓ unauthorized create without token                                    0.08s  
  ✓ unauthorized update without token                                    0.07s  
  ✓ unauthorized delete without token                                    0.09s  
  ✓ path traversal in id parameter                                       0.16s  
  ✓ sql injection in filter parameter                                    0.15s  
  ✓ sql injection in search parameter                                    0.15s  
  ✓ sql injection in sort parameter                                      0.14s  
  ✓ metadata with malicious json                                         0.15s  
  ✓ very long string in fields                                           0.17s  
  ✓ unicode and special characters                                       0.15s  
  ✓ null byte injection                                                  0.15s  
  ✓ json injection in metadata                                           0.15s  

   PASS  Tests\Feature\Api\LookupValidationExtendedTest
  ✓ metadata with various data types                                     0.20s  
  ✓ color hex various formats                                            0.18s  
  ✓ color hex invalid formats                                            0.17s  
  ✓ display order boundary values                                        0.18s  
  ✓ type value max length                                                0.14s  
  ✓ type value exceeds max length                                        0.14s  
  ✓ label max length                                                     0.15s  
  ✓ label exceeds max length                                             0.14s  
  ✓ is active boolean values                                             0.18s  
  ✓ empty strings in required fields                                     0.14s  
  ✓ whitespace only strings                                              0.13s  
  ✓ special characters in fields                                         0.17s  
  ✓ display order with float                                             0.15s  
  ✓ display order with string                                            0.13s  

   PASS  Tests\Feature\Api\MarketVerticalControllerTest
  ✓ index returns all market verticals                                   0.17s  
  ✓ store creates market vertical                                        0.16s  
  ✓ update modifies market vertical                                      0.16s  
  ✓ delete removes market vertical                                       0.15s  
  ✓ show returns market vertical                                         0.15s  

   PASS  Tests\Feature\Api\MembershipControllerTest
  ✓ index filters by business id                                         0.20s  
  ✓ store enforces unique user business                                  0.16s  
  ✓ membership observer dispatches model changed event                   0.13s  

   PASS  Tests\Feature\Api\MembershipSyncTest
  ✓ sync returns all memberships when no updated since                   0.19s  
  ✓ sync returns only changed memberships after updated since            0.18s  
  ✓ sync excludes specified ids                                          0.19s  
  ✓ sync returns deleted memberships                                     0.21s  
  ✓ sync filters by business id                                          0.19s  
  ✓ sync requires authentication                                         0.07s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.15s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\ModuleControllerTest
  ✓ index returns list                                                   0.13s  
  ✓ show returns item                                                    0.13s  
  ✓ store creates item                                                   0.11s  
  ✓ update modifies item                                                 0.11s  
  ✓ delete soft deletes item                                             0.17s  

   PASS  Tests\Feature\Api\NotificationSettingControllerTest
  ✓ index filters by business id                                         0.23s  
  ✓ store creates notification setting                                   0.17s  
  ✓ update modifies notification setting                                 0.22s  
  ✓ delete removes notification setting                                  0.19s  
  ✓ show returns notification setting                                    0.19s  

   PASS  Tests\Feature\Api\NotificationSettingSyncTest
  ✓ sync returns all settings when no updated since                      0.20s  
  ✓ sync returns only changed settings after updated since               0.19s  
  ✓ sync excludes specified ids                                          0.19s  
  ✓ sync returns deleted settings                                        0.19s  
  ✓ sync filters by business id                                          0.22s  
  ✓ sync requires authentication                                         0.07s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.15s  
  ✓ sync combines updated since and exclude ids                          0.25s  

   PASS  Tests\Feature\Api\PasswordResetControllerExpandedTest
  ✓ request sends notification for existing user                         0.17s  
  ✓ request returns success for nonexistent user                         0.08s  
  ✓ request creates token in database                                    0.11s  
  ✓ request updates existing token when outside throttle                 0.15s  
  ✓ request respects throttling                                          0.15s  
  ✓ request allows new request after throttle period                     0.94s  
  ✓ request validates email format                                       0.14s  
  ✓ request validates email required                                     0.12s  
  ✓ verify accepts valid token                                           0.16s  
  ✓ verify rejects invalid token                                         0.14s  
  ✓ verify rejects expired token                                         0.11s  
  ✓ verify validates required fields                                     0.07s  
  ✓ verify returns business data when user has membership                0.16s  
  ✓ reset updates password and deletes token                             0.15s  
  ✓ reset returns authentication token                                   0.15s  
  ✓ reset rejects invalid token                                          0.11s  
  ✓ reset rejects expired token                                          0.11s  
  ✓ reset validates password min length                                  0.12s  
  ✓ reset validates password confirmation                                0.11s  
  ✓ reset validates required fields                                      0.07s  
  ✓ reset returns 404 for nonexistent user                               0.08s  
  ✓ reset allows login with new password                                 0.19s  
  ✓ reset prevents login with old password                               0.14s  
  ✓ cancel deletes valid token                                           0.11s  
  ✓ cancel returns success even with invalid token                       0.11s  
  ✓ cancel validates required fields                                     0.09s  
  ✓ reset returns business unit data when available                      0.15s  

   PASS  Tests\Feature\Api\PatientControllerTest
  ✓ index filters by business id                                         0.30s  
  ✓ index supports search                                                0.22s  
  ✓ store creates patient                                                0.18s  
  ✓ update modifies patient                                              0.18s  
  ✓ delete removes patient                                               0.19s  
  ✓ show returns patient                                                 0.18s  
  ✓ sync returns changed and deleted patients                            0.20s  

   PASS  Tests\Feature\Api\PatientFeedbackControllerTest
  ✓ index filters by business id                                         0.29s  
  ✓ store creates patient feedback                                       0.21s  
  ✓ update modifies patient feedback                                     0.21s  
  ✓ delete removes patient feedback                                      0.22s  
  ✓ show returns patient feedback                                        0.21s  

   PASS  Tests\Feature\Api\PatientFeedbackSyncTest
  ✓ sync returns all feedbacks when no updated since                     0.19s  
  ✓ sync returns only changed feedbacks after updated since              0.20s  
  ✓ sync excludes specified ids                                          0.19s  
  ✓ sync returns deleted feedbacks                                       0.19s  
  ✓ sync filters by business id                                          0.24s  
  ✓ sync requires authentication                                         0.07s  
  ✓ sync requires business id                                            0.13s  
  ✓ sync handles empty results                                           0.13s  
  ✓ sync returns server time                                             0.15s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\PermissionControllerTest
  ✓ index returns all permissions                                        0.16s  
  ✓ store creates permission                                             0.17s  
  ✓ update modifies permission                                           0.15s  
  ✓ delete removes permission                                            0.15s  
  ✓ show returns permission                                              0.15s  

   PASS  Tests\Feature\Api\PlanModuleControllerTest
  ✓ index returns all plan modules                                       0.20s  
  ✓ store creates plan module                                            0.15s  
  ✓ update modifies plan module                                          0.15s  
  ✓ delete removes plan module                                           0.16s  
  ✓ show returns plan module                                             0.15s  

   PASS  Tests\Feature\Api\ProfessionalServiceControllerTest
  ✓ index filters by business id                                         0.28s  
  ✓ store creates professional service                                   0.20s  
  ✓ update modifies professional service                                 0.24s  
  ✓ delete removes professional service                                  0.21s  
  ✓ show returns professional service                                    0.22s  

   FAIL  Tests\Feature\Api\RolePermissionControllerTest
  ✓ index returns role permissions                                       0.15s  
  ✓ store creates role permission                                        0.14s  
  ⨯ update modifies role permission                                      0.15s  
  ⨯ delete removes role permission                                       0.14s  
  ⨯ show returns role permission                                         0.15s  

   PASS  Tests\Feature\Api\SaleControllerTest
  ✓ index filters by business id                                         0.19s  
  ✓ index supports search                                                0.16s  
  ✓ store creates sale                                                   0.72s  
  ✓ update modifies sale                                                 0.56s  
  ✓ delete removes sale                                                  0.25s  
  ✓ show returns sale                                                    0.19s  

   PASS  Tests\Feature\Api\SaleItemControllerTest
  ✓ index filters by business id                                         0.30s  
  ✓ store creates sale item                                              0.37s  
  ✓ update modifies sale item                                            0.20s  
  ✓ delete removes sale item                                             0.21s  
  ✓ show returns sale item                                               0.20s  
  ✓ index filters by sale id                                             0.21s  

   PASS  Tests\Feature\Api\SaleItemSyncTest
  ✓ sync returns all sale items when no updated since                    0.22s  
  ✓ sync returns only changed sale items after updated since             0.19s  
  ✓ sync excludes specified ids                                          0.20s  
  ✓ sync returns deleted sale items                                      0.22s  
  ✓ sync filters by business id                                          0.23s  
  ✓ sync requires authentication                                         0.07s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.16s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\SaleSyncTest
  ✓ sync returns all sales when no updated since                         0.17s  
  ✓ sync returns only changed sales after updated since                  0.17s  
  ✓ sync excludes specified ids                                          0.16s  
  ✓ sync returns deleted sales                                           0.17s  
  ✓ sync filters by business id                                          0.17s  
  ✓ sync requires authentication                                         0.09s  
  ✓ sync requires business id                                            0.15s  
  ✓ sync handles empty results                                           0.15s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.18s  

   PASS  Tests\Feature\Api\ScheduleOverrideControllerTest
  ✓ index filters by business id                                         0.22s  
  ✓ store creates schedule override                                      0.17s  
  ✓ update modifies schedule override                                    0.20s  
  ✓ delete removes schedule override                                     0.18s  
  ✓ show returns schedule override                                       0.17s  

   PASS  Tests\Feature\Api\ServiceCategoryControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.17s  
  ✓ store returns 422 with missing required fields                       0.14s  
  ✓ update returns 404 for nonexistent category                          0.14s  
  ✓ update returns 422 with invalid data                                 0.17s  
  ✓ show returns 404 for nonexistent category                            0.14s  
  ✓ delete returns 404 for nonexistent category                          0.15s  
  ✓ store returns 422 with invalid business id                           0.16s  
  ✓ store returns 422 with invalid business unit id                      0.14s  
  ✓ store returns 422 with invalid market vertical id                    0.14s  
  ✓ sync returns 422 with invalid business id                            0.15s  
  ✓ sync returns 422 with missing business id                            0.14s  
  ✓ sync returns 422 with invalid updated since                          0.14s  
  ✓ sync returns 422 with invalid exclude ids                            0.14s  
  ✓ store returns 422 with invalid color format                          0.16s  

   WARN  Tests\Feature\Api\ServicePackageControllerEdgeCasesTest
  ✓ store with zero discount amount                                      0.16s  
  ✓ store with negative discount amount                                  0.16s  
  ✓ store with empty description                                         0.15s  
  ✓ store with inactive package                                          0.16s  
  ✓ update with partial data                                             0.16s  
  ✓ show returns package with items count                                0.21s  
  ✓ index pagination works correctly                                     0.16s  
  ✓ delete soft deletes package                                          0.15s  
  - sync excludes specified ids → Sync route not available               0.16s  

   PASS  Tests\Feature\Api\ServicePackageControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.17s  
  ✓ store returns 422 with missing required fields                       0.16s  
  ✓ update returns 404 for nonexistent package                           0.80s  
  ✓ update returns 422 with invalid data                                 0.37s  
  ✓ show returns 404 for nonexistent package                             0.31s  
  ✓ delete returns 404 for nonexistent package                           0.17s  
  ✓ store returns 422 with invalid business id                           0.15s  
  ✓ store returns 422 with invalid business unit id                      0.15s  
  ✓ sync returns 422 with invalid business id                            0.17s  
  ✓ sync returns 422 with missing business id                            0.15s  
  ✓ sync returns 422 with invalid updated since                          0.14s  
  ✓ sync returns 422 with invalid exclude ids                            0.16s  

   PASS  Tests\Feature\Api\ServicePackageControllerTest
  ✓ index filters by business id                                         0.15s  
  ✓ store creates service package                                        0.16s  
  ✓ update modifies service package                                      0.15s  
  ✓ delete removes service package                                       0.16s  
  ✓ show returns service package                                         0.17s  
  ✓ sync returns changed and deleted packages                            0.19s  

   PASS  Tests\Feature\Api\ServicePackageFilterAndSearchTest
  ✓ index filters by business unit id                                    0.16s  
  ✓ index filters by is active                                           0.15s  
  ✓ index returns all packages for business                              0.17s  
  ✓ index returns packages ordered by creation                           0.16s  
  ✓ index returns packages with different prices                         0.15s  
  ✓ index returns packages with different names                          0.16s  
  ✓ index pagination with custom per page                                0.16s  
  ✓ index pagination second page                                         0.16s  
  ✓ index handles invalid page number                                    0.16s  
  ✓ index handles negative page number                                   0.15s  
  ✓ index handles very large page number                                 0.14s  

   PASS  Tests\Feature\Api\ServicePackageItemControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.17s  
  ✓ store returns 422 with missing required fields                       0.14s  
  ✓ store returns 422 with nonexistent service package id                0.20s  
  ✓ store returns 422 with nonexistent service id                        0.16s  
  ✓ store returns 422 with negative quantity                             0.18s  
  ✓ store returns 422 with negative prices                               0.17s  
  ✓ update returns 404 for nonexistent item                              0.19s  
  ✓ update returns 422 with invalid data                                 0.17s  
  ✓ show returns 404 for nonexistent item                                0.14s  
  ✓ delete returns 404 for nonexistent item                              0.16s  
  ✓ store returns 401 without authentication                             0.18s  
  ✓ store succeeds without business id header if inferred                0.18s  
  ✓ sync returns 422 with invalid business id                            0.16s  
  ✓ sync returns 422 with missing business id                            0.15s  
  ✓ sync returns 422 with invalid updated since                          0.21s  
  ✓ sync returns 422 with invalid exclude ids                            0.17s  

   PASS  Tests\Feature\Api\ServicePackageItemControllerTest
  ✓ index filters by business id                                         0.26s  
  ✓ store creates service package item                                   0.19s  
  ✓ update modifies service package item                                 0.19s  
  ✓ delete removes service package item                                  0.20s  
  ✓ show returns service package item                                    0.18s  
  ✓ sync returns changed and deleted items                               0.19s  

   PASS  Tests\Feature\Api\ServicePackageItemSyncDetailedTest
  ✓ sync returns only changed items after since                          2.28s  
  ✓ sync returns deleted items after since                               0.27s  
  ✓ sync returns all items when no since                                 1.70s  
  ✓ sync excludes specified ids                                          0.73s  
  ✓ sync includes server time                                            0.25s  
  ✓ sync filters by business id                                          0.29s  
  ✓ sync handles updated items                                           2.31s  

   PASS  Tests\Feature\Api\ServicePackageSyncDetailedTest
  ✓ sync returns only changed packages after since                       2.18s  
  ✓ sync returns deleted packages after since                            0.14s  
  ✓ sync returns all packages when no since                              0.15s  
  ✓ sync returns server time                                             0.15s  
  ✓ sync filters by business id                                          0.18s  
  ✓ sync handles updated packages                                        0.16s  

   PASS  Tests\Feature\Api\SystemNotificationControllerTest
  ✓ index filters by business id                                         0.24s  
  ✓ index supports search                                                0.18s  
  ✓ store creates system notification                                    0.18s  
  ✓ update modifies system notification                                  0.23s  
  ✓ delete removes system notification                                   0.19s  
  ✓ show returns system notification                                     0.19s  
  ✓ sync returns changed and deleted notifications                       0.19s  

   PASS  Tests\Feature\Api\SystemNotificationSyncTest
  ✓ sync returns all notifications when no updated since                 0.15s  
  ✓ sync returns only changed notifications after updated since          0.16s  
  ✓ sync excludes specified ids                                          0.18s  
  ✓ sync returns deleted notifications                                   0.16s  
  ✓ sync filters by business id                                          0.16s  
  ✓ sync requires authentication                                         0.08s  
  ✓ sync requires business id                                            0.18s  
  ✓ sync handles empty results                                           0.15s  
  ✓ sync returns server time                                             0.41s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\TransactionControllerTest
  ✓ index filters by business id                                         0.25s  
  ✓ store creates transaction                                            0.19s  
  ✓ update modifies transaction                                          0.94s  
  ✓ delete removes transaction                                           0.42s  
  ✓ show returns transaction                                             0.19s  
  ✓ sync returns changed and deleted transactions                        0.20s  
  ✓ sync excludes specified ids                                          0.20s  
  ✓ sync handles empty results                                           0.15s  
  ✓ sync handles future updated since                                    0.19s  
  ✓ sync returns server time in iso8601                                  0.15s  
  ✓ sync handles multiple exclude ids                                    0.20s  
  ✓ sync handles deleted transactions with since                         0.18s  
  ✓ sync handles deleted transactions without since                      0.20s  
  ✓ sync filters by business id correctly                                0.19s  
  ✓ sync handles invalid business id                                     0.17s  
  ✓ sync handles invalid updated since format                            0.15s  
  ✓ sync handles empty exclude ids array                                 0.18s  
  ✓ index filters by payment method                                      0.19s  
  ✓ index filters by status lookup id                                    0.22s  
  ✓ store validates required fields                                      0.17s  
  ✓ store validates amount is numeric                                    0.18s  
  ✓ store validates transaction date format                              0.19s  
  ✓ update validates foreign key constraints                             0.17s  
  ✓ delete requires authorization                                        0.17s  
  ✓ show returns 404 for nonexistent transaction                         0.17s  
  ✓ show returns 403 for different business                              0.17s  
  ✓ index paginates results                                              0.21s  
  ✓ index sorts by created at desc                                       0.19s  

   PASS  Tests\Feature\Api\TransactionSyncTest
  ✓ sync returns all transactions when no updated since                  0.18s  
  ✓ sync returns only changed transactions after updated since           0.18s  
  ✓ sync excludes specified ids                                          0.17s  
  ✓ sync returns deleted transactions                                    0.17s  
  ✓ sync filters by business id                                          0.17s  
  ✓ sync requires authentication                                         0.09s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.15s  
  ✓ sync combines updated since and exclude ids                          0.19s  

   PASS  Tests\Feature\Api\UserControllerCreateTest
  ✓ store creates membership via observer with header only               0.17s  
  ✓ store fails for user not in business                                 0.16s  
  ✓ store creates user with valid data                                   0.18s  
  ✓ store requires authentication                                        0.08s  
  ✓ store validates required fields                                      0.15s  
  ✓ store validates email format                                         0.18s  
  ✓ store validates email uniqueness                                     0.19s  
  ✓ store validates password min length                                  0.17s  
  ✓ store validates cpf format                                           0.15s  
  ✓ store validates cpf uniqueness                                       0.19s  
  ✓ store creates user with optional fields                              0.17s  
  ✓ store creates membership via observer                                0.17s  

   PASS  Tests\Feature\Api\UserControllerDeleteTest
  ✓ destroy soft deletes user                                            0.24s  
  ✓ destroy requires authentication                                      0.12s  
  ✓ destroy returns 404 for nonexistent user                             0.15s  
  ✓ destroy cannot delete user from different business                   0.19s  
  ✓ destroy does not delete memberships                                  0.18s  
  ✓ destroy can be undone by restoring                                   0.18s  

   PASS  Tests\Feature\Api\UserControllerShowTest
  ✓ show returns user details                                            0.21s  
  ✓ show does not expose password                                        0.20s  
  ✓ show requires authentication                                         0.15s  
  ✓ show returns 404 for nonexistent user                                0.18s  
  ✓ show cannot view user from different business                        0.19s  
  ✓ show returns soft deleted user when included                         0.19s  

   PASS  Tests\Feature\Api\UserControllerUpdateTest
  ✓ update modifies user name                                            0.23s  
  ✓ update modifies user email                                           0.76s  
  ✓ update validates email uniqueness                                    0.81s  
  ✓ update allows same email for same user                               0.26s  
  ✓ update modifies user password                                        0.24s  
  ✓ update modifies optional fields                                      0.23s  
  ✓ update requires authentication                                       0.15s  
  ✓ update returns 404 for nonexistent user                              0.17s  
  ✓ update cannot modify user from different business                    0.21s  
  ✓ update validates cpf uniqueness                                      0.23s  
  ✓ update returns 404 for soft deleted user                             0.22s  

   PASS  Tests\Feature\Api\UserPatientControllerTest
  ✓ index filters by business id                                         0.22s  
  ✓ store creates user patient                                           0.21s  
  ✓ update modifies user patient                                         0.19s  
  ✓ delete removes user patient                                          0.19s  
  ✓ show returns user patient                                            0.21s  

   PASS  Tests\Feature\Api\UserProfessionalControllerTest
  ✓ index returns user professionals                                     0.22s  
  ✓ store creates user professional                                      0.20s  
  ✓ update modifies user professional                                    0.19s  
  ✓ delete removes user professional                                     0.19s  
  ✓ show returns user professional                                       0.19s  

   PASS  Tests\Feature\Api\UserWorkScheduleControllerTest
  ✓ index filters by business id                                         0.21s  
  ✓ store creates user work schedule                                     0.18s  
  ✓ update modifies user work schedule                                   0.19s  
  ✓ delete removes user work schedule                                    0.22s  
  ✓ show returns user work schedule                                      0.20s  

   PASS  Tests\Feature\Api\UserWorkScheduleSyncTest
  ✓ sync returns all schedules when no updated since                     0.17s  
  ✓ sync returns only changed schedules after updated since              0.16s  
  ✓ sync excludes specified ids                                          0.15s  
  ✓ sync returns deleted schedules                                       0.15s  
  ✓ sync filters by business id                                          0.15s  
  ✓ sync requires authentication                                         0.09s  
  ✓ sync requires business id                                            0.14s  
  ✓ sync handles empty results                                           0.14s  
  ✓ sync returns server time                                             0.14s  
  ✓ sync combines updated since and exclude ids                          0.19s  
  ────────────────────────────────────────────────────────────────────────────  
   FAILED  Tests\Feature\Api\RolePermissionControllerTest > update modifies…    
  Expected response status code [200] but received 403.
Failed asserting that 403 is identical to 200.

  at tests/Feature/Api/RolePermissionControllerTest.php:100
     96▕             ->withHeader('Authorization', 'Bearer '.$ctx['token'])
     97▕             ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
     98▕             ->putJson('/api/v1/role-permissions/'.$rolePermission->role_id, $payload);
     99▕ 
  ➜ 100▕         $res->assertStatus(200);
    101▕         $this->assertDatabaseHas('role_permissions', [
    102▕             'role_id' => $ctx['role']->role_id,
    103▕             'permission_id' => $permission2->permission_id,
    104▕         ]);

  ────────────────────────────────────────────────────────────────────────────  
   FAILED  Tests\Feature\Api\RolePermissionControllerTest > delete removes r…   
  Expected response status code [200] but received 403.
Failed asserting that 403 is identical to 200.

  at tests/Feature/Api/RolePermissionControllerTest.php:121
    117▕             ->withHeader('Authorization', 'Bearer '.$ctx['token'])
    118▕             ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
    119▕             ->deleteJson('/api/v1/role-permissions/'.$rolePermission->role_id);
    120▕ 
  ➜ 121▕         $res->assertStatus(200);
    122▕         $this->assertDatabaseMissing('role_permissions', [
    123▕             'role_id' => $ctx['role']->role_id,
    124▕             'permission_id' => $permission->permission_id,
    125▕         ]);

  ────────────────────────────────────────────────────────────────────────────  
   FAILED  Tests\Feature\Api\RolePermissionControllerTest > show returns rol…   
  Expected response status code [200] but received 403.
Failed asserting that 403 is identical to 200.

  at tests/Feature/Api/RolePermissionControllerTest.php:142
    138▕             ->withHeader('Authorization', 'Bearer '.$ctx['token'])
    139▕             ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
    140▕             ->getJson('/api/v1/role-permissions/'.$rolePermission->role_id);
    141▕ 
  ➜ 142▕         $res->assertStatus(200);
    143▕         $res->assertJsonPath('data.role_id', $ctx['role']->role_id);
    144▕         $res->assertJsonPath('data.permission_id', $permission->permission_id);
    145▕     }
    146▕ }


  Tests:    3 failed, 4 skipped, 676 passed (1942 assertions)
  Duration: 136.21s
```
```
</details>

### 2. Backend (execução seguinte) — `php artisan test`
> Fonte: `test_failures_2.txt`

<details>
<summary>Cli dump completo</summary>

```text
```text
   PASS  Tests\Feature\Api\AnamnesisQuestionScopeControllerTest
  ✓ index filters by business id                                         2.95s  
  ✓ store creates anamnesis question scope                               2.16s  
  ✓ update modifies anamnesis question scope                             1.34s  
  ✓ delete removes anamnesis question scope                              0.70s  
  ✓ show returns anamnesis question scope                                0.94s  

   PASS  Tests\Feature\Api\ApiKeyControllerTest
  ✓ index filters by business id                                         0.93s  
  ✓ index supports search                                                0.42s  
  ✓ store creates api key                                                0.44s  
  ✓ update modifies api key                                              0.50s  
  ✓ delete removes api key                                               0.33s  
  ✓ show returns api key                                                 0.27s  
  ✓ sync returns changed and deleted api keys                            0.36s  
  ✓ store rejects without name                                           0.58s  
  ✓ store rejects name too long                                          0.45s  
  ✓ store rejects invalid business id                                    0.32s  
  ✓ store rejects invalid scopes                                         0.29s  
  ✓ update rejects invalid expires at                                    0.59s  
  ✓ update rejects invalid revoked at                                    0.79s  
  ✓ update rejects nonexistent business id                               0.74s  
  ✓ index requires authentication                                        0.37s  
  ✓ index filters by authenticated user business                         0.69s  
  ✓ show blocks access to other business api key                         0.64s  
  ✓ store blocks creation without membership                             0.59s  
  ✓ update blocks update of other business api key                       0.37s  
  ✓ delete blocks deletion of other business api key                     0.34s  
  ✓ user without membership cannot access api keys                       0.36s  
  ✓ store generates secret automatically when not provided               0.32s  
  ✓ store generates last four correctly                                  0.30s  
  ✓ store sets default scopes when not provided                          0.31s  
  ✓ store uses provided scopes when present                              0.30s  
  ✓ store encrypts secret before saving                                  0.27s  
  ✓ store returns plain text secret in response                          0.28s  
  ✓ update does not regenerate secret                                    0.27s  
  ✓ show returns 404 for nonexistent api key                             0.27s  
  ✓ show returns 404 for other business api key                          0.27s  
  ✓ update returns 404 for nonexistent api key                           0.25s  
  ✓ delete returns 404 for nonexistent api key                           0.25s  
  ✓ sync returns only changed since timestamp                            1.48s  
  ✓ sync returns only deleted since timestamp                            1.59s  
  ✓ sync excludes provided ids                                           0.89s  
  ✓ sync works with null updated since                                   2.90s  
  ✓ delete performs soft delete                                          1.02s  
  ✓ index does not return deleted keys by default                        0.59s  
  ✓ index returns deleted keys with only deleted scope                   0.61s  
  ✓ sync includes deleted keys in deleted array                          0.35s  
  ✓ index supports pagination                                            0.31s  
  ✓ index supports ordering                                              0.33s  
  ✓ index supports multiple filters                                      0.44s  
  ✓ index handles empty results                                          1.10s  
  ✓ store handles special characters in name                             0.79s  
  ✓ store handles unicode in name                                        0.70s  
  ✓ store handles max length name                                        0.82s  
  ✓ update handles partial updates                                       0.53s  
  ✓ update handles revoking key                                          0.73s  
  ✓ update handles unrevoking key                                        0.61s  
  ✓ update handles setting expiration                                    0.84s  
  ✓ update handles removing expiration                                   0.95s  
  ✓ index filters by created at range                                    1.27s  
  ✓ index filters by name exact match                                    0.85s  
  ✓ store rejects empty name string                                      0.75s  
  ✓ store rejects name with only whitespace                              0.75s  
  ✓ update rejects empty name string                                     0.77s  
  ✓ store handles large scopes array                                     0.63s  
  ✓ update handles large scopes array                                    1.52s  
  ✓ store handles future expiration date                                 0.49s  
  ✓ store handles past expiration date                                   0.99s  
  ✓ sync handles empty exclude ids                                       0.64s  
  ✓ sync handles large exclude ids array                                 0.33s  
  ✓ index returns correct meta information                               0.37s  
  ✓ show returns complete resource structure                             0.42s  
  ✓ delete returns correct response structure                            0.30s  
  ✓ store creates with all optional fields                               0.30s  
  ✓ update handles all fields simultaneously                             0.29s  
  ✓ index handles search with no results                                 0.30s  
  ✓ index handles case insensitive search                                0.29s  
  ✓ exposed scopes returns correct array                                 0.28s  
  ✓ searchable by returns name field                                     0.31s  
  ✓ filterable by returns correct fields                                 0.26s  
  ✓ get default admin scopes returns complete list                       0.29s  
  ✓ get default admin scopes are used when no scopes provided            0.44s  
  ✓ searchable by allows searching by name                               0.33s  
  ✓ filterable by allows filtering by business id                        0.28s  
  ✓ filterable by allows filtering by created at                         0.36s  
  ✓ store handles sql injection attempt in name                          0.30s  
  ✓ store handles xss attempt in name                                    0.42s  
  ✓ update handles null scopes explicitly                                0.47s  
  ✓ store handles negative business id                                   0.49s  
  ✓ store handles zero business id                                       0.46s  
  ✓ store handles invalid date format for expires at                     0.50s  
  ✓ store handles far future date                                        0.36s  
  ✓ store handles far past date                                          0.39s  
  ✓ index handles very large page number                                 0.58s  
  ✓ index handles negative page number                                   2.49s  
  ✓ show handles non existent id with sql injection                      0.88s  

   PASS  Tests\Feature\Api\AppointmentIntegrationControllerTest
  ✓ index filters by business id                                         1.56s  
  ✓ store creates appointment integration                                0.78s  
  ✓ update modifies appointment integration                              0.89s  
  ✓ delete removes appointment integration                               1.03s  
  ✓ show returns appointment integration                                 1.08s  

   PASS  Tests\Feature\Api\AppointmentIntegrationSyncTest
  ✓ sync returns all integrations when no updated since                  0.93s  
  ✓ sync returns only changed integrations after updated since           0.92s  
  ✓ sync excludes specified ids                                          0.84s  
  ✓ sync returns deleted integrations                                    0.55s  
  ✓ sync filters by business id                                          3.38s  
  ✓ sync requires authentication                                         0.44s  
  ✓ sync requires business id                                            0.57s  
  ✓ sync handles empty results                                           0.68s  
  ✓ sync returns server time                                             0.76s  
  ✓ sync combines updated since and exclude ids                          1.32s  

   PASS  Tests\Feature\Api\AppointmentSyncTest
  ✓ sync returns all appointments when no updated since                  1.08s  
  ✓ sync returns only changed appointments after updated since           0.98s  
  ✓ sync excludes specified ids                                          0.85s  
  ✓ sync returns deleted appointments                                    0.93s  
  ✓ sync filters by business id                                          1.16s  
  ✓ sync requires authentication                                         0.29s  
  ✓ sync requires business id                                            0.71s  
  ✓ sync handles empty results                                           0.71s  
  ✓ sync returns server time                                             0.59s  
  ✓ sync combines updated since and exclude ids                          0.65s  

   PASS  Tests\Feature\Api\AuthControllerExpandedTest
  ✓ token returns membership data with business and unit                 0.68s  
  ✓ token with x business id header selects specific membership          0.64s  
  ✓ token without x business id uses most recent membership              2.31s  
  ✓ token returns null business when user has no membership              0.81s  
  ✓ token validates email format                                         0.45s  
  ✓ token validates password min length                                  0.51s  
  ✓ token validates required fields                                      0.36s  
  ✓ token returns 401 for nonexistent user                               0.36s  
  ✓ token returns 401 for wrong password                                 0.70s  
  ✓ token returns expires at timestamp                                   0.74s  
  ✓ logout revokes current token                                         0.47s  
  ✓ logout requires authentication                                       0.21s  
  ✓ logout does not affect other tokens                                  0.29s  
  ✓ session returns 401 when unauthenticated                             0.14s  
  ✓ session returns context with x business id header                    0.34s  
  ✓ session returns most recent membership without header                0.32s  
  ✓ session returns null when user has no membership                     0.37s  
  ✓ session includes all membership relationships                        0.39s  

   PASS  Tests\Feature\Api\BusinessControllerTest
  ✓ index returns businesses                                             0.40s  
  ✓ store creates business                                               0.27s  
  ✓ update merges colors associatively                                   0.25s  
  ✓ update replaces sequential arrays in colors                          0.25s  
  ✓ update merges images associatively                                   0.26s  
  ✓ update without colors or images preserves existing                   0.25s  
  ✓ show returns business                                                0.25s  
  ✓ delete removes business                                              0.24s  
  ✓ validation requires name on create                                   0.27s  
  ✓ search filters by name                                               0.33s  
  ✓ cross tenant returns 404 not 403                                     0.28s  
  ✓ update handles empty colors update                                   0.23s  
  ✓ update handles empty images update                                   0.25s  
  ✓ update handles deeply nested colors                                  0.25s  
  ✓ update handles complex images structure                              0.33s  
  ✓ validation requires market vertical id on create                     0.42s  
  ✓ validation requires plan id to be integer when provided              0.41s  
  ✓ validation accepts omitted plan id                                   0.46s  
  ✓ search filters by slug                                               0.36s  
  ✓ cannot access deleted business                                       0.37s  
  ✓ index excludes deleted businesses                                    0.34s  
  ✓ update preserves existing colors when not provided                   0.33s  
  ✓ update preserves existing images when not provided                   1.02s  
  ✓ update with only name does not use service                           1.10s  

   WARN  Tests\Feature\Api\BusinessUnitControllerTest
  ✓ index returns business units                                         1.82s  
  ✓ store creates business unit                                          0.66s  
  ✓ store requires unique email                                          0.59s  
  ✓ show returns business unit                                           0.58s  
  ✓ update modifies business unit                                        0.50s  
  ✓ update syncs business unit hours                                     0.34s  
  ✓ update removes hours not in request                                  0.27s  
  ✓ delete removes business unit                                         0.24s  
  ✓ search filters by term                                               0.26s  
  ✓ search filters by email                                              0.25s  
  ✓ validation requires name                                             0.24s  
  ✓ validation requires email                                            0.25s  
  ✓ validation requires timezone                                         0.23s  
  ✓ validation requires currency                                         0.26s  
  ✓ validation requires business id on create                            0.30s  
  ✓ cross tenant returns 404 not 403                                     0.37s  
  ✓ includes business unit hours when requested                          0.24s  
  ✓ filter by name                                                       0.23s  
  ✓ filter by business id                                                0.27s  
  ✓ search by phone                                                      0.23s  
  ✓ search by address                                                    0.23s  
  ✓ update without hours preserves existing hours                        0.23s  
  ✓ validation rejects invalid email format                              0.28s  
  ✓ validation accepts any timezone string                               0.72s  
  ✓ validation accepts any currency string                               0.70s  
  - update validation rejects invalid email format when provided → Emai… 0.71s  
  ✓ cannot access deleted unit                                           1.99s  
  ✓ index excludes deleted units                                         1.32s  
  ✓ update hours with invalid day of week                                0.54s  

   PASS  Tests\Feature\Api\BusinessUnitHourSyncTest
  ✓ sync returns all hours when no updated since                         0.62s  
  ✓ sync returns only changed hours after updated since                  0.43s  
  ✓ sync excludes specified ids                                          0.49s  
  ✓ sync filters by business id                                          0.31s  
  ✓ sync requires authentication                                         0.16s  
  ✓ sync requires business id                                            0.43s  
  ✓ sync handles empty results                                           0.31s  
  ✓ sync returns server time                                             0.29s  
  ✓ sync combines updated since and exclude ids                          0.27s  

   PASS  Tests\Feature\Api\BusinessUpdateColorsTest
  ✓ can update business colors with nested properties                    0.30s  
  ✓ partial update preserves other colors                                0.25s  

   PASS  Tests\Feature\Api\CalendarIntegrationControllerTest
  ✓ index filters by business id                                         0.44s  
  ✓ store creates calendar integration                                   0.29s  
  ✓ update modifies calendar integration                                 0.25s  
  ✓ delete removes calendar integration                                  0.31s  
  ✓ show returns calendar integration                                    0.28s  

   PASS  Tests\Feature\Api\CalendarIntegrationSyncTest
  ✓ sync returns all integrations when no updated since                  0.23s  
  ✓ sync returns only changed integrations after updated since           0.23s  
  ✓ sync excludes specified ids                                          0.24s  
  ✓ sync returns deleted integrations                                    0.23s  
  ✓ sync filters by business id                                          0.26s  
  ✓ sync requires authentication                                         0.11s  
  ✓ sync requires business id                                            0.25s  
  ✓ sync handles empty results                                           0.22s  
  ✓ sync returns server time                                             0.23s  
  ✓ sync combines updated since and exclude ids                          0.26s  

   WARN  Tests\Feature\Api\Integrations\EvolutionMessageControllerTest
  - send text persists message and uses idempotency header → Spatie Lar… 0.13s  
  - send media persists message with caption and filename → Spatie Lara… 0.10s  

   PASS  Tests\Feature\Api\LookupConcurrencyTest
  ✓ concurrent updates to same lookup                                    0.35s  
  ✓ concurrent creates with same type value                              0.31s  
  ✓ concurrent deletes                                                   0.25s  
  ✓ concurrent reads during update                                       0.30s  
  ✓ transaction isolation                                                0.24s  
  ✓ race condition in unique validation                                  0.23s  
  ✓ concurrent filter operations                                         0.30s  

   PASS  Tests\Feature\Api\LookupControllerTest
  ✓ index returns all lookups                                            0.25s  
  ✓ index returns no matches for missing type filter                     0.23s  
  ✓ store creates lookup                                                 0.23s  
  ✓ store requires authentication                                        0.13s  
  ✓ update modifies lookup                                               0.26s  
  ✓ update returns 404 for missing lookup                                0.22s  
  ✓ delete removes lookup                                                0.23s  
  ✓ delete returns 404 for missing lookup                                0.24s  
  ✓ show returns lookup                                                  0.22s  
  ✓ index filters by type                                                0.21s  
  ✓ index filters by is active true                                      0.21s  
  ✓ index filters by is active false                                     0.21s  
  ✓ index filters by type and is active                                  0.22s  
  ✓ index searches by label                                              0.24s  
  ✓ index searches by value                                              0.26s  
  ✓ index searches with special characters                               0.23s  
  ✓ index paginates results                                              0.24s  
  ✓ index honors limit parameter                                         0.31s  
  ✓ index returns second page                                            0.25s  
  ✓ index handles invalid page number                                    0.21s  
  ✓ index returns 401 without token                                      0.11s  
  ✓ show returns 404 for missing lookup                                  0.24s  
  ✓ index sorts by display order ascending                               0.28s  
  ✓ index sorts by display order descending                              0.34s  
  ✓ index sorts by label                                                 0.28s  
  ✓ index combines filter search and sort                                1.91s  
  ✓ index combines filters search sort and pagination metadata           0.58s  
  ✓ index returns validation error for invalid sort field                0.27s  
  ✓ index returns filtered results when filter applied                   0.50s  

   PASS  Tests\Feature\Api\LookupEdgeCasesTest
  ✓ create with complex metadata                                         0.36s  
  ✓ create with different color hex formats                              0.29s  
  ✓ update partial fields                                                0.24s  
  ✓ search with special characters                                       0.23s  
  ✓ search with sql injection attempt                                    0.22s  
  ✓ lookups are global not filtered by business                          0.32s  
  ✓ create with empty metadata                                           0.51s  
  ✓ create without color hex                                             0.23s  
  ✓ display order can be zero                                            0.26s  
  ✓ display order cannot be negative                                     0.22s  
  ✓ combined filters with search                                         0.23s  

   PASS  Tests\Feature\Api\LookupPerformanceTest
  ✓ index performance with many lookups                                  1.57s  
  ✓ get lookups by type performance                                      0.81s  
  ✓ pagination performance with many lookups                             2.39s  
  ✓ search performance with many lookups                                 1.92s  
  ✓ filter by type performance                                           1.71s  
  ✓ combined filters performance                                         0.63s  
  ✓ no n plus one queries                                                0.41s  
  ✓ large dataset pagination performance                                 1.58s  

   PASS  Tests\Feature\Api\LookupRequestValidationTest
  ✓ store requires type field                                            0.24s  
  ✓ store requires value field                                           0.32s  
  ✓ store requires label field                                           0.51s  
  ✓ store requires display order field                                   0.41s  
  ✓ store rejects negative display order                                 0.35s  
  ✓ store requires is active field                                       0.32s  
  ✓ store rejects type exceeding max length                              0.28s  
  ✓ store accepts type at max length                                     0.23s  
  ✓ store rejects invalid hex color format                               0.35s  
  ✓ store rejects invalid metadata type                                  0.32s  
  ✓ store rejects value exceeding max length                             0.32s  
  ✓ store accepts value at max length                                    1.81s  
  ✓ store rejects label exceeding max length                             0.78s  
  ✓ store accepts label at max length                                    0.34s  
  ✓ store rejects color hex exceeding max length                         0.37s  
  ✓ store accepts color hex at max length                                0.46s  
  ✓ store rejects non string type                                        0.33s  
  ✓ store rejects non string value                                       0.38s  
  ✓ store rejects non string label                                       0.38s  
  ✓ store rejects non integer display order                              0.27s  
  ✓ store rejects non boolean is active                                  0.23s  
  ✓ store allows duplicate type with different values                    0.24s  
  ✓ store allows duplicate value when type differs                       0.29s  
  ✓ store rejects duplicate type value combination                       0.30s  
  ✓ update allows same type and value for same record                    0.24s  
  ✓ update rejects duplicate type from other record                      0.26s  
  ✓ update allows duplicate value when type differs                      0.68s  
  ✓ update rejects duplicate type value combination                      0.25s  
  ✓ store accepts valid json metadata                                    0.29s  
  ✓ store accepts null metadata                                          0.23s  
  ✓ store accepts valid hex color                                        0.25s  
  ✓ store accepts missing color hex                                      0.23s  

   PASS  Tests\Feature\Api\LookupSecurityTest
  ✓ sql injection in type field                                          0.28s  
  ✓ sql injection in value field                                         0.30s  
  ✓ sql injection in label field                                         0.31s  
  ✓ xss in label field                                                   0.28s  
  ✓ unauthorized access without token                                    0.15s  
  ✓ unauthorized access with invalid token                               0.12s  
  ✓ unauthorized create without token                                    0.12s  
  ✓ unauthorized update without token                                    0.12s  
  ✓ unauthorized delete without token                                    0.15s  
  ✓ path traversal in id parameter                                       0.27s  
  ✓ sql injection in filter parameter                                    0.26s  
  ✓ sql injection in search parameter                                    0.31s  
  ✓ sql injection in sort parameter                                      0.29s  
  ✓ metadata with malicious json                                         0.28s  
  ✓ very long string in fields                                           0.30s  
  ✓ unicode and special characters                                       0.23s  
  ✓ null byte injection                                                  0.39s  
  ✓ json injection in metadata                                           0.40s  

   PASS  Tests\Feature\Api\LookupValidationExtendedTest
  ✓ metadata with various data types                                     0.62s  
  ✓ color hex various formats                                            1.60s  
  ✓ color hex invalid formats                                            0.48s  
  ✓ display order boundary values                                        0.31s  
  ✓ type value max length                                                0.26s  
  ✓ type value exceeds max length                                        0.26s  
  ✓ label max length                                                     0.27s  
  ✓ label exceeds max length                                             0.26s  
  ✓ is active boolean values                                             0.29s  
  ✓ empty strings in required fields                                     0.24s  
  ✓ whitespace only strings                                              0.22s  
  ✓ special characters in fields                                         0.30s  
  ✓ display order with float                                             0.25s  
  ✓ display order with string                                            0.22s  

   PASS  Tests\Feature\Api\MarketVerticalControllerTest
  ✓ index returns all market verticals                                   0.27s  
  ✓ store creates market vertical                                        0.25s  
  ✓ update modifies market vertical                                      0.23s  
  ✓ delete removes market vertical                                       0.27s  
  ✓ show returns market vertical                                         0.21s  

   PASS  Tests\Feature\Api\MembershipControllerTest
  ✓ index filters by business id                                         0.32s  
  ✓ store enforces unique user business                                  0.24s  
  ✓ membership observer dispatches model changed event                   0.18s  

   PASS  Tests\Feature\Api\MembershipSyncTest
  ✓ sync returns all memberships when no updated since                   0.39s  
  ✓ sync returns only changed memberships after updated since            0.43s  
  ✓ sync excludes specified ids                                          0.32s  
  ✓ sync returns deleted memberships                                     0.31s  
  ✓ sync filters by business id                                          0.34s  
  ✓ sync requires authentication                                         0.12s  
  ✓ sync requires business id                                            0.23s  
  ✓ sync handles empty results                                           0.29s  
  ✓ sync returns server time                                             0.21s  
  ✓ sync combines updated since and exclude ids                          0.29s  

   PASS  Tests\Feature\Api\ModuleControllerTest
  ✓ index returns list                                                   0.20s  
  ✓ show returns item                                                    0.16s  
  ✓ store creates item                                                   0.16s  
  ✓ update modifies item                                                 0.16s  
  ✓ delete soft deletes item                                             0.21s  

   PASS  Tests\Feature\Api\NotificationSettingControllerTest
  ✓ index filters by business id                                         0.61s  
  ✓ store creates notification setting                                   0.48s  
  ✓ update modifies notification setting                                 2.30s  
  ✓ delete removes notification setting                                  0.91s  
  ✓ show returns notification setting                                    0.49s  

   PASS  Tests\Feature\Api\NotificationSettingSyncTest
  ✓ sync returns all settings when no updated since                      0.37s  
  ✓ sync returns only changed settings after updated since               0.36s  
  ✓ sync excludes specified ids                                          0.35s  
  ✓ sync returns deleted settings                                        0.33s  
  ✓ sync filters by business id                                          0.32s  
  ✓ sync requires authentication                                         0.11s  
  ✓ sync requires business id                                            0.20s  
  ✓ sync handles empty results                                           0.20s  
  ✓ sync returns server time                                             0.22s  
  ✓ sync combines updated since and exclude ids                          0.40s  

   PASS  Tests\Feature\Api\PasswordResetControllerExpandedTest
  ✓ request sends notification for existing user                         0.26s  
  ✓ request returns success for nonexistent user                         0.11s  
  ✓ request creates token in database                                    0.15s  
  ✓ request updates existing token when outside throttle                 0.21s  
  ✓ request respects throttling                                          0.16s  
  ✓ request allows new request after throttle period                     0.22s  
  ✓ request validates email format                                       0.10s  
  ✓ request validates email required                                     0.09s  
  ✓ verify accepts valid token                                           0.20s  
  ✓ verify rejects invalid token                                         0.17s  
  ✓ verify rejects expired token                                         0.16s  
  ✓ verify validates required fields                                     0.09s  
  ✓ verify returns business data when user has membership                0.20s  
  ✓ reset updates password and deletes token                             0.22s  
  ✓ reset returns authentication token                                   0.21s  
  ✓ reset rejects invalid token                                          0.16s  
  ✓ reset rejects expired token                                          0.16s  
  ✓ reset validates password min length                                  0.17s  
  ✓ reset validates password confirmation                                0.15s  
  ✓ reset validates required fields                                      0.10s  
  ✓ reset returns 404 for nonexistent user                               0.10s  
  ✓ reset allows login with new password                                 0.50s  
  ✓ reset prevents login with old password                               0.29s  
  ✓ cancel deletes valid token                                           0.27s  
  ✓ cancel returns success even with invalid token                       0.22s  
  ✓ cancel validates required fields                                     0.16s  
  ✓ reset returns business unit data when available                      0.25s  

   FAIL  Tests\Feature\Api\PatientControllerTest
  ✓ index filters by business id                                         0.66s  
  ✓ index supports search                                                0.34s  
  ✓ store creates patient                                                0.29s  
  ✓ update modifies patient                                              0.31s  
  ✓ delete removes patient                                               0.36s  
  ✓ show returns patient                                                 0.25s  
  ⨯ sync returns changed and deleted patients                            0.29s  

   PASS  Tests\Feature\Api\PatientFeedbackControllerTest
  ✓ index filters by business id                                         0.38s  
  ✓ store creates patient feedback                                       0.30s  
  ✓ update modifies patient feedback                                     0.30s  
  ✓ delete removes patient feedback                                      0.33s  
  ✓ show returns patient feedback                                        0.34s  

   PASS  Tests\Feature\Api\PatientFeedbackSyncTest
  ✓ sync returns all feedbacks when no updated since                     0.30s  
  ✓ sync returns only changed feedbacks after updated since              0.28s  
  ✓ sync excludes specified ids                                          0.26s  
  ✓ sync returns deleted feedbacks                                       0.31s  
  ✓ sync filters by business id                                          0.33s  
  ✓ sync requires authentication                                         0.09s  
  ✓ sync requires business id                                            0.20s  
  ✓ sync handles empty results                                           0.21s  
  ✓ sync returns server time                                             0.25s  
  ✓ sync combines updated since and exclude ids                          1.52s  

   PASS  Tests\Feature\Api\PermissionControllerTest
  ✓ index returns all permissions                                        0.46s  
  ✓ store creates permission                                             0.49s  
  ✓ update modifies permission                                           0.42s  
  ✓ delete removes permission                                            0.44s  
  ✓ show returns permission                                              0.36s  

   PASS  Tests\Feature\Api\PlanModuleControllerTest
  ✓ index returns all plan modules                                       0.85s  
  ✓ store creates plan module                                            0.49s  
  ✓ update modifies plan module                                          0.58s  
  ✓ delete removes plan module                                           0.43s  
  ✓ show returns plan module                                             0.32s  

   PASS  Tests\Feature\Api\ProfessionalServiceControllerTest
  ✓ index filters by business id                                         0.80s  
  ✓ store creates professional service                                   0.51s  
  ✓ update modifies professional service                                 0.61s  
  ✓ delete removes professional service                                  0.54s  
  ✓ show returns professional service                                    1.03s  

   PASS  Tests\Feature\Api\RolePermissionControllerTest
  ✓ index returns role permissions                                       0.69s  
  ✓ store creates role permission                                        0.64s  
  ✓ update modifies role permission                                      0.85s  
  ✓ delete removes role permission                                       0.58s  
  ✓ show returns role permission                                         0.63s  

   PASS  Tests\Feature\Api\SaleControllerTest
  ✓ index filters by business id                                         0.54s  
  ✓ index supports search                                                1.86s  
  ✓ store creates sale                                                   0.85s  
  ✓ update modifies sale                                                 0.57s  
  ✓ delete removes sale                                                  0.48s  
  ✓ show returns sale                                                    0.48s  

   PASS  Tests\Feature\Api\SaleItemControllerTest
  ✓ index filters by business id                                         0.78s  
  ✓ store creates sale item                                              0.52s  
  ✓ update modifies sale item                                            0.49s  
  ✓ delete removes sale item                                             0.43s  
  ✓ show returns sale item                                               0.49s  
  ✓ index filters by sale id                                             0.73s  

   PASS  Tests\Feature\Api\SaleItemSyncTest
  ✓ sync returns all sale items when no updated since                    2.29s  
  ✓ sync returns only changed sale items after updated since             1.01s  
  ✓ sync excludes specified ids                                          0.77s  
  ✓ sync returns deleted sale items                                      0.60s  
  ✓ sync filters by business id                                          0.40s  
  ✓ sync requires authentication                                         0.11s  
  ✓ sync requires business id                                            0.28s  
  ✓ sync handles empty results                                           0.25s  
  ✓ sync returns server time                                             0.25s  
  ✓ sync combines updated since and exclude ids                          0.31s  

   PASS  Tests\Feature\Api\SaleSyncTest
  ✓ sync returns all sales when no updated since                         0.27s  
  ✓ sync returns only changed sales after updated since                  0.28s  
  ✓ sync excludes specified ids                                          0.27s  
  ✓ sync returns deleted sales                                           0.29s  
  ✓ sync filters by business id                                          0.59s  
  ✓ sync requires authentication                                         0.32s  
  ✓ sync requires business id                                            0.41s  
  ✓ sync handles empty results                                           0.27s  
  ✓ sync returns server time                                             0.34s  
  ✓ sync combines updated since and exclude ids                          0.44s  

   PASS  Tests\Feature\Api\ScheduleOverrideControllerTest
  ✓ index filters by business id                                         0.50s  
  ✓ store creates schedule override                                      0.40s  
  ✓ update modifies schedule override                                    0.35s  
  ✓ delete removes schedule override                                     0.37s  
  ✓ show returns schedule override                                       0.34s  

   PASS  Tests\Feature\Api\ServiceCategoryControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.35s  
  ✓ store returns 422 with missing required fields                       0.43s  
  ✓ update returns 404 for nonexistent category                          0.40s  
  ✓ update returns 422 with invalid data                                 0.55s  
  ✓ show returns 404 for nonexistent category                            0.50s  
  ✓ delete returns 404 for nonexistent category                          0.99s  
  ✓ store returns 422 with invalid business id                           0.81s  
  ✓ store returns 422 with invalid business unit id                      2.48s  
  ✓ store returns 422 with invalid market vertical id                    0.72s  
  ✓ sync returns 422 with invalid business id                            0.49s  
  ✓ sync returns 422 with missing business id                            0.39s  
  ✓ sync returns 422 with invalid updated since                          0.33s  
  ✓ sync returns 422 with invalid exclude ids                            0.24s  
  ✓ store returns 422 with invalid color format                          0.27s  

   WARN  Tests\Feature\Api\ServicePackageControllerEdgeCasesTest
  ✓ store with zero discount amount                                      0.30s  
  ✓ store with negative discount amount                                  0.28s  
  ✓ store with empty description                                         0.26s  
  ✓ store with inactive package                                          0.29s  
  ✓ update with partial data                                             0.23s  
  ✓ show returns package with items count                                0.33s  
  ✓ index pagination works correctly                                     0.26s  
  ✓ delete soft deletes package                                          0.23s  
  - sync excludes specified ids → Sync route not available               0.26s  

   PASS  Tests\Feature\Api\ServicePackageControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.29s  
  ✓ store returns 422 with missing required fields                       0.26s  
  ✓ update returns 404 for nonexistent package                           0.23s  
  ✓ update returns 422 with invalid data                                 0.24s  
  ✓ show returns 404 for nonexistent package                             0.28s  
  ✓ delete returns 404 for nonexistent package                           0.23s  
  ✓ store returns 422 with invalid business id                           0.23s  
  ✓ store returns 422 with invalid business unit id                      0.22s  
  ✓ sync returns 422 with invalid business id                            0.29s  
  ✓ sync returns 422 with missing business id                            0.31s  
  ✓ sync returns 422 with invalid updated since                          0.26s  
  ✓ sync returns 422 with invalid exclude ids                            0.29s  

   PASS  Tests\Feature\Api\ServicePackageControllerTest
  ✓ index filters by business id                                         0.31s  
  ✓ store creates service package                                        0.36s  
  ✓ update modifies service package                                      0.35s  
  ✓ delete removes service package                                       0.26s  
  ✓ show returns service package                                         0.29s  
  ✓ sync returns changed and deleted packages                            0.36s  

   PASS  Tests\Feature\Api\ServicePackageFilterAndSearchTest
  ✓ index filters by business unit id                                    0.31s  
  ✓ index filters by is active                                           0.43s  
  ✓ index returns all packages for business                              0.48s  
  ✓ index returns packages ordered by creation                           0.39s  
  ✓ index returns packages with different prices                         0.32s  
  ✓ index returns packages with different names                          0.32s  
  ✓ index pagination with custom per page                                0.36s  
  ✓ index pagination second page                                         0.34s  
  ✓ index handles invalid page number                                    0.26s  
  ✓ index handles negative page number                                   0.26s  
  ✓ index handles very large page number                                 0.24s  

   PASS  Tests\Feature\Api\ServicePackageItemControllerErrorTest
  ✓ store returns 422 with invalid data                                  0.28s  
  ✓ store returns 422 with missing required fields                       2.30s  
  ✓ store returns 422 with nonexistent service package id                0.52s  
  ✓ store returns 422 with nonexistent service id                        0.32s  
  ✓ store returns 422 with negative quantity                             0.34s  
  ✓ store returns 422 with negative prices                               0.66s  
  ✓ update returns 404 for nonexistent item                              0.69s  
  ✓ update returns 422 with invalid data                                 0.59s  
  ✓ show returns 404 for nonexistent item                                0.39s  
  ✓ delete returns 404 for nonexistent item                              0.59s  
  ✓ store returns 401 without authentication                             0.39s  
  ✓ store succeeds without business id header if inferred                1.00s  
  ✓ sync returns 422 with invalid business id                            0.82s  
  ✓ sync returns 422 with missing business id                            0.92s  
  ✓ sync returns 422 with invalid updated since                          0.78s  
  ✓ sync returns 422 with invalid exclude ids                            0.77s  

   PASS  Tests\Feature\Api\ServicePackageItemControllerTest
  ✓ index filters by business id                                         0.96s  
  ✓ store creates service package item                                   0.61s  
  ✓ update modifies service package item                                 0.49s  
  ✓ delete removes service package item                                  0.54s  
  ✓ show returns service package item                                    0.39s  
  ✓ sync returns changed and deleted items                               0.37s  

   PASS  Tests\Feature\Api\ServicePackageItemSyncDetailedTest
  ✓ sync returns only changed items after since                          2.71s  
  ✓ sync returns deleted items after since                               1.70s  
  ✓ sync returns all items when no since                                 0.75s  
  ✓ sync excludes specified ids                                          0.58s  
  ✓ sync includes server time                                            0.37s  
  ✓ sync filters by business id                                          0.94s  
  ✓ sync handles updated items                                           2.96s  

   PASS  Tests\Feature\Api\ServicePackageSyncDetailedTest
  ✓ sync returns only changed packages after since                       4.53s  
  ✓ sync returns deleted packages after since                            0.62s  
  ✓ sync returns all packages when no since                              0.46s  
  ✓ sync returns server time                                             0.36s  
  ✓ sync filters by business id                                          0.40s  
  ✓ sync handles updated packages                                        0.30s  

   PASS  Tests\Feature\Api\SystemNotificationControllerTest
  ✓ index filters by business id                                         0.54s  
  ✓ index supports search                                                0.41s  
  ✓ store creates system notification                                    0.42s  
  ✓ update modifies system notification                                  0.47s  
  ✓ delete removes system notification                                   0.84s  
  ✓ show returns system notification                                     3.61s  
  ✓ sync returns changed and deleted notifications                       1.12s  

   PASS  Tests\Feature\Api\SystemNotificationSyncTest
  ✓ sync returns all notifications when no updated since                 0.61s  
  ✓ sync returns only changed notifications after updated since          0.63s  
  ✓ sync excludes specified ids                                          1.12s  
  ✓ sync returns deleted notifications                                   1.02s  
  ✓ sync filters by business id                                          1.93s  
  ✓ sync requires authentication                                         0.66s  
  ✓ sync requires business id                                            1.12s  
  ✓ sync handles empty results                                           0.76s  
  ✓ sync returns server time                                             0.44s  
  ✓ sync combines updated since and exclude ids                          0.51s  

   PASS  Tests\Feature\Api\TransactionControllerTest
  ✓ index filters by business id                                         0.47s  
  ✓ store creates transaction                                            0.39s  
  ✓ update modifies transaction                                          0.79s  
  ✓ delete removes transaction                                           1.21s  
  ✓ show returns transaction                                             0.64s  
  ✓ sync returns changed and deleted transactions                        0.59s  
  ✓ sync excludes specified ids                                          0.41s  
  ✓ sync handles empty results                                           0.35s  
  ✓ sync handles future updated since                                    1.29s  
  ✓ sync returns server time in iso8601                                  4.46s  
  ✓ sync handles multiple exclude ids                                    0.76s  
  ✓ sync handles deleted transactions with since                         0.66s  
  ✓ sync handles deleted transactions without since                      0.66s  
  ✓ sync filters by business id correctly                                0.35s  
  ✓ sync handles invalid business id                                     0.29s  
  ✓ sync handles invalid updated since format                            0.25s  
  ✓ sync handles empty exclude ids array                                 0.27s  
  ✓ index filters by payment method                                      0.33s  
  ✓ index filters by status lookup id                                    0.32s  
  ✓ store validates required fields                                      0.24s  
  ✓ store validates amount is numeric                                    0.31s  
  ✓ store validates transaction date format                              0.39s  
  ✓ update validates foreign key constraints                             0.33s  
  ✓ delete requires authorization                                        0.31s  
  ✓ show returns 404 for nonexistent transaction                         0.28s  
  ✓ show returns 403 for different business                              0.28s  
  ✓ index paginates results                                              0.34s  
  ✓ index sorts by created at desc                                       0.31s  

   PASS  Tests\Feature\Api\TransactionSyncTest
  ✓ sync returns all transactions when no updated since                  0.34s  
  ✓ sync returns only changed transactions after updated since           0.36s  
  ✓ sync excludes specified ids                                          0.33s  
  ✓ sync returns deleted transactions                                    0.33s  
  ✓ sync filters by business id                                          0.29s  
  ✓ sync requires authentication                                         0.18s  
  ✓ sync requires business id                                            0.26s  
  ✓ sync handles empty results                                           0.24s  
  ✓ sync returns server time                                             0.24s  
  ✓ sync combines updated since and exclude ids                          0.35s  

   PASS  Tests\Feature\Api\UserControllerCreateTest
  ✓ store creates membership via observer with header only               0.38s  
  ✓ store fails for user not in business                                 0.31s  
  ✓ store creates user with valid data                                   0.30s  
  ✓ store requires authentication                                        0.11s  
  ✓ store validates required fields                                      0.23s  
  ✓ store validates email format                                         0.25s  
  ✓ store validates email uniqueness                                     0.29s  
  ✓ store validates password min length                                  0.39s  
  ✓ store validates cpf format                                           0.44s  
  ✓ store validates cpf uniqueness                                       0.85s  
  ✓ store creates user with optional fields                              0.49s  
  ✓ store creates membership via observer                                0.63s  

   PASS  Tests\Feature\Api\UserControllerDeleteTest
  ✓ destroy soft deletes user                                            0.72s  
  ✓ destroy requires authentication                                      0.42s  
  ✓ destroy returns 404 for nonexistent user                             0.51s  
  ✓ destroy cannot delete user from different business                   0.43s  
  ✓ destroy does not delete memberships                                  0.31s  
  ✓ destroy can be undone by restoring                                   0.32s  

   PASS  Tests\Feature\Api\UserControllerShowTest
  ✓ show returns user details                                            0.36s  
  ✓ show does not expose password                                        0.31s  
  ✓ show requires authentication                                         0.18s  
  ✓ show returns 404 for nonexistent user                                0.32s  
  ✓ show cannot view user from different business                        0.33s  
  ✓ show returns soft deleted user when included                         0.44s  

   PASS  Tests\Feature\Api\UserControllerUpdateTest
  ✓ update modifies user name                                            0.45s  
  ✓ update modifies user email                                           2.53s  
  ✓ update validates email uniqueness                                    0.48s  
  ✓ update allows same email for same user                               0.58s  
  ✓ update modifies user password                                        0.49s  
  ✓ update modifies optional fields                                      0.50s  
  ✓ update requires authentication                                       0.31s  
  ✓ update returns 404 for nonexistent user                              0.37s  
  ✓ update cannot modify user from different business                    1.03s  
  ✓ update validates cpf uniqueness                                      1.45s  
  ✓ update returns 404 for soft deleted user                             1.31s  

   PASS  Tests\Feature\Api\UserPatientControllerTest
  ✓ index filters by business id                                         1.17s  
  ✓ store creates user patient                                           2.55s  
  ✓ update modifies user patient                                         0.88s  
  ✓ delete removes user patient                                          0.50s  
  ✓ show returns user patient                                            0.42s  

   PASS  Tests\Feature\Api\UserProfessionalControllerTest
  ✓ index returns user professionals                                     0.40s  
  ✓ store creates user professional                                      0.37s  
  ✓ update modifies user professional                                    0.31s  
  ✓ delete removes user professional                                     0.33s  
  ✓ show returns user professional                                       0.28s  

   PASS  Tests\Feature\Api\UserWorkScheduleControllerTest
  ✓ index filters by business id                                         0.33s  
  ✓ store creates user work schedule                                     0.29s  
  ✓ update modifies user work schedule                                   0.28s  
  ✓ delete removes user work schedule                                    0.30s  
  ✓ show returns user work schedule                                      0.29s  

   PASS  Tests\Feature\Api\UserWorkScheduleSyncTest
  ✓ sync returns all schedules when no updated since                     0.24s  
  ✓ sync returns only changed schedules after updated since              0.31s  
  ✓ sync excludes specified ids                                          0.27s  
  ✓ sync returns deleted schedules                                       0.24s  
  ✓ sync filters by business id                                          0.24s  
  ✓ sync requires authentication                                         0.13s  
  ✓ sync requires business id                                            0.22s  
  ✓ sync handles empty results                                           0.25s  
  ✓ sync returns server time                                             0.26s  
  ✓ sync combines updated since and exclude ids                          0.72s  
  ────────────────────────────────────────────────────────────────────────────  
   FAILED  Tests\Feature\Api\PatientControllerTest > sync returns changed an…   
  Expected response status code [200] but received 500.
Failed asserting that 500 is identical to 200.

The following exception occurred during the last request:

InvalidArgumentException: Malformed UTF-8 characters, possibly incorrectly encoded in /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/JsonResponse.php:89
Stack trace:
#0 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/symfony/http-foundation/JsonResponse.php(49): Illuminate\Http\JsonResponse->setData(Array)
#1 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/JsonResponse.php(31): Symfony\Component\HttpFoundation\JsonResponse->__construct(Array, 200, Array, false)
#2 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/ResponseFactory.php(105): Illuminate\Http\JsonResponse->__construct(Array, 200, Array, 0)
#3 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Http/Controllers/Api/PatientController.php(102): Illuminate\Routing\ResponseFactory->json(Array)
#4 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Controller.php(54): App\Http\Controllers\Api\PatientController->sync(Object(App\Http\Requests\SyncPatientsRequest))
#5 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/ControllerDispatcher.php(43): Illuminate\Routing\Controller->callAction('sync', Array)
#6 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Route.php(265): Illuminate\Routing\ControllerDispatcher->dispatch(Object(Illuminate\Routing\Route), Object(App\Http\Controllers\Api\PatientController), 'sync')
#7 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Route.php(211): Illuminate\Routing\Route->runController()
#8 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Router.php(822): Illuminate\Routing\Route->run()
#9 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(180): Illuminate\Routing\Router->Illuminate\Routing\{closure}(Object(Illuminate\Http\Request))
#10 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/tailflow/laravel-orion/src/Http/Middleware/EnforceExpectsJson.php(21): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#11 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Orion\Http\Middleware\EnforceExpectsJson->handle(Object(Illuminate\Http\Request), Object(Closure))
#12 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Http/Middleware/LocaleMiddleware.php(21): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#13 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): App\Http\Middleware\LocaleMiddleware->handle(Object(Illuminate\Http\Request), Object(Closure))
#14 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Http/Middleware/TenantRequestContext.php(46): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#15 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): App\Http\Middleware\TenantRequestContext->handle(Object(Illuminate\Http\Request), Object(Closure))
#16 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Middleware/SubstituteBindings.php(50): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#17 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Routing\Middleware\SubstituteBindings->handle(Object(Illuminate\Http\Request), Object(Closure))
#18 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Middleware/ThrottleRequests.php(166): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#19 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Middleware/ThrottleRequests.php(129): Illuminate\Routing\Middleware\ThrottleRequests->handleRequest(Object(Illuminate\Http\Request), Object(Closure), Array)
#20 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Middleware/ThrottleRequests.php(90): Illuminate\Routing\Middleware\ThrottleRequests->handleRequestUsingNamedLimiter(Object(Illuminate\Http\Request), Object(Closure), 'api', Object(Closure))
#21 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Routing\Middleware\ThrottleRequests->handle(Object(Illuminate\Http\Request), Object(Closure), 'api')
#22 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Auth/Middleware/Authenticate.php(63): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#23 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Auth\Middleware\Authenticate->handle(Object(Illuminate\Http\Request), Object(Closure), 'sanctum')
#24 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(137): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#25 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Router.php(821): Illuminate\Pipeline\Pipeline->then(Object(Closure))
#26 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Router.php(800): Illuminate\Routing\Router->runRouteWithinStack(Object(Illuminate\Routing\Route), Object(Illuminate\Http\Request))
#27 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Router.php(764): Illuminate\Routing\Router->runRoute(Object(Illuminate\Http\Request), Object(Illuminate\Routing\Route))
#28 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Routing/Router.php(753): Illuminate\Routing\Router->dispatchToRoute(Object(Illuminate\Http\Request))
#29 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php(200): Illuminate\Routing\Router->dispatch(Object(Illuminate\Http\Request))
#30 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(180): Illuminate\Foundation\Http\Kernel->Illuminate\Foundation\Http\{closure}(Object(Illuminate\Http\Request))
#31 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/TransformsRequest.php(21): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#32 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/ConvertEmptyStringsToNull.php(31): Illuminate\Foundation\Http\Middleware\TransformsRequest->handle(Object(Illuminate\Http\Request), Object(Closure))
#33 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull->handle(Object(Illuminate\Http\Request), Object(Closure))
#34 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/TransformsRequest.php(21): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#35 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/TrimStrings.php(51): Illuminate\Foundation\Http\Middleware\TransformsRequest->handle(Object(Illuminate\Http\Request), Object(Closure))
#36 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Foundation\Http\Middleware\TrimStrings->handle(Object(Illuminate\Http\Request), Object(Closure))
#37 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/Middleware/ValidatePostSize.php(27): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#38 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Http\Middleware\ValidatePostSize->handle(Object(Illuminate\Http\Request), Object(Closure))
#39 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/PreventRequestsDuringMaintenance.php(109): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#40 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Foundation\Http\Middleware\PreventRequestsDuringMaintenance->handle(Object(Illuminate\Http\Request), Object(Closure))
#41 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/Middleware/HandleCors.php(61): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#42 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Http\Middleware\HandleCors->handle(Object(Illuminate\Http\Request), Object(Closure))
#43 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/Middleware/TrustProxies.php(58): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#44 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Http\Middleware\TrustProxies->handle(Object(Illuminate\Http\Request), Object(Closure))
#45 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Middleware/InvokeDeferredCallbacks.php(22): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#46 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Foundation\Http\Middleware\InvokeDeferredCallbacks->handle(Object(Illuminate\Http\Request), Object(Closure))
#47 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Http/Middleware/ValidatePathEncoding.php(26): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#48 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(219): Illuminate\Http\Middleware\ValidatePathEncoding->handle(Object(Illuminate\Http\Request), Object(Closure))
#49 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php(137): Illuminate\Pipeline\Pipeline->Illuminate\Pipeline\{closure}(Object(Illuminate\Http\Request))
#50 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php(175): Illuminate\Pipeline\Pipeline->then(Object(Closure))
#51 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php(144): Illuminate\Foundation\Http\Kernel->sendRequestThroughRouter(Object(Illuminate\Http\Request))
#52 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Testing/Concerns/MakesHttpRequests.php(607): Illuminate\Foundation\Http\Kernel->handle(Object(Illuminate\Http\Request))
#53 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Testing/Concerns/MakesHttpRequests.php(573): Illuminate\Foundation\Testing\TestCase->call('GET', '/api/v1/patient...', Array, Array, Array, Array, '[]')
#54 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/laravel/framework/src/Illuminate/Foundation/Testing/Concerns/MakesHttpRequests.php(381): Illuminate\Foundation\Testing\TestCase->json('GET', '/api/v1/patient...', Array, Array, 0)
#55 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/tests/Feature/Api/PatientControllerTest.php(185): Illuminate\Foundation\Testing\TestCase->getJson('/api/v1/patient...')
#56 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestCase.php(1657): Tests\Feature\Api\PatientControllerTest->test_sync_returns_changed_and_deleted_patients()
#57 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestCase.php(515): PHPUnit\Framework\TestCase->runTest()
#58 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestRunner/TestRunner.php(87): PHPUnit\Framework\TestCase->runBare()
#59 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestCase.php(361): PHPUnit\Framework\TestRunner->run(Object(Tests\Feature\Api\PatientControllerTest))
#60 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestSuite.php(369): PHPUnit\Framework\TestCase->run()
#61 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/Framework/TestSuite.php(369): PHPUnit\Framework\TestSuite->run()
#62 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/TextUI/TestRunner.php(64): PHPUnit\Framework\TestSuite->run()
#63 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/src/TextUI/Application.php(211): PHPUnit\TextUI\TestRunner->run(Object(PHPUnit\TextUI\Configuration\Configuration), Object(PHPUnit\Runner\ResultCache\DefaultResultCache), Object(PHPUnit\Framework\TestSuite))
#64 /Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/vendor/phpunit/phpunit/phpunit(104): PHPUnit\TextUI\Application->run(Array)
#65 {main}

----------------------------------------------------------------------------------

Malformed UTF-8 characters, possibly incorrectly encoded

  at tests/Feature/Api/PatientControllerTest.php:187
    183▕             ->withHeader('Authorization', 'Bearer '.$ctx['token'])
    184▕             ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
    185▕             ->getJson('/api/v1/patients/sync?updated_since='.urlencode($since->toIso8601String()) . '&business_id=' . $ctx['business']->business_id);
    186▕ 
  ➜ 187▕         $res->assertStatus(200);
    188▕         $data = $res->json();
    189▕         $this->assertArrayHasKey('changed', $data);
    190▕         $this->assertArrayHasKey('deleted', $data);
    191▕         $this->assertArrayHasKey('serverTime', $data);


  Tests:    1 failed, 4 skipped, 678 passed (1943 assertions)
  Duration: 353.14s
```
```
</details>

### 3. Execuções auxiliares — `all_tests_output.txt`
> Contém o recorte do run anterior com falhas em resources/service_category* (trecho já listado nos checklists).

### 4. Frontend — Vitest dentro do bundle `release_bundle`
> Obtido via `npm run ai:sensors -- --bundle=release_bundle --run` (ID cmd 479). Logs resumidos (warnings i18n/Pinia + 58 arquivos / 118 testes falhos). O output bruto está registrado no console do run e será exportado para arquivo dedicado (`.ai-doc/data/quality/vitest-run-20260107.log`) no próximo ciclo.

- Alertas recorrentes:
  - `[Vue warn]: Component "i18n-t" has already been registered in target app.`
  - `[intlify] Not found 'settings.unitName' key in 'pt' locale messages.`
  - `ECONNREFUSED 127.0.0.1:3000` para componentes que simulam upload/settings.

## ☑️ Checklist de Correção por Teste Falho

### Backend — API Role Permission
- [ ] `Tests\Feature\Api\RolePermissionControllerTest::update modifies role permission` (recebendo 403)
- [ ] `Tests\Feature\Api\RolePermissionControllerTest::delete removes role permission` (recebendo 403)
- [ ] `Tests\Feature\Api\RolePermissionControllerTest::show returns role permission` (recebendo 403)

### Backend — Patient Sync
- [ ] `Tests\Feature\Api\PatientControllerTest::sync returns changed and deleted patients` (500 — `Malformed UTF-8 characters`)

### Backend — Service Category (HTTP Resource)
- [ ] `Tests\Unit\Http\Resources\ServiceCategoryResourceTest::resource formats timestamps as iso`
- [ ] `Tests\Unit\Http\Resources\ServiceCategoryResourceTest::resource handles null optional fields`
- [ ] `Tests\Unit\Http\Resources\ServiceCategoryResourceTest::resource casts is active to boolean`

### Backend — Service Category (Model)
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category can load market vertical relation`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category can load business relation`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category can load business unit relation`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category can load services relation`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category soft deletes`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category casts is active to boolean`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category uses custom primary key`
- [ ] `Tests\Unit\Models\ServiceCategoryTest::service category tenant owned scope`

### Backend — Service Category Observer
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::updated event can be handled`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::deleted event can be handled`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::observer is called when category is created`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::observer is called when category is updated`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::observer is called when category is deleted`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::observer handles multiple events in sequence`
- [ ] `Tests\Unit\Observers\ServiceCategoryObserverTest::observer receives correct model data`

### Frontend — Vitest (prioridade máxima)
- [ ] `resources/js/modules/service_categories/ui/__tests__/ServiceCategoryList.spec.ts`
- [ ] `resources/js/Pages/NewPages/Settings/tabs/__tests__/GeneralSettingsTab.onColorChange.spec.ts`
- [ ] `resources/js/components/forms/__tests__/FieldUpload.auto.spec.ts`
- [ ] `resources/js/components/forms/__tests__/FieldUpload.manual.spec.ts`
- [ ] `resources/js/Pages/NewPages/Settings/__tests__/SettingsPage.urlSync.spec.ts`
- [ ] `resources/js/Pages/Users/__tests__/Edit.submit.fail.spec.ts`
- [ ] `resources/js/modules/auth/ui/__tests__/LoginForm.comprehensive.spec.ts`
- [ ] `resources/js/modules/auth/ui/__tests__/RegisterNewPasswordForm.comprehensive.spec.ts`
- [ ] `resources/js/modules/auth/ui/__tests__/ForgotPasswordForm.comprehensive.spec.ts`
- [ ] `resources/js/__tests__/Experiencia.spec.ts`
- [ ] `resources/js/__tests__/Relatorios.spec.ts`
- [ ] `resources/js/__tests__/metricas-page.spec.ts`
- [ ] `resources/js/Pages/__tests__/Financeiro.spec.ts`
- [ ] `resources/js/Pages/components/__tests__/NotificationsPlayground.lookups.spec.ts`
- [ ] `resources/js/modules/service_packages/data/__tests__/queries.spec.ts`
- [ ] `resources/js/components/layout/__tests__/SidebarItem.spec.ts`
- [ ] `resources/js/components/ui/__tests__/Pagination.spec.ts`
- [ ] `resources/js/components/ui/__tests__/StatCard.spec.js`
- [ ] `resources/js/components/forms/__tests__/FieldSelect.test.ts`
  - _Observação_: lista inicial baseada nos arquivos marcados como `queued`/`0/1` pelo Vitest; completar com o checklist final após o dump completo (`vitest --reporter json`).

## ✅ Passo a Passo
1. **Logar falhas** (feito): dumps PHP + resumo Vitest incorporados à task.
2. **Fatiar execução**: rodar cada suite falha isolada (`npm run test -- <spec>` / `php artisan test --filter`) e anexar saída por checklist.
3. **Corrigir traduções/mocks** e limpar warnings Pinia/Intlify.
4. **Reexecutar sensores frontend** (`npm run test`, `npm run test:changed`, `ai:lint`, `ai:dashboard`) + publicar checklist no ClickUp.
5. **Atualizar task + relatórios** com novidades e mover para `done/` após validação.

## 📏 Definição de Pronto (DoD)
- [ ] Todas as suites Vitest (frontend) passam localmente (`npm run test`).
- [ ] `npm run test:changed` roda sem falhas.
- [ ] Relatórios de lint/dashboard atualizados após correção.
- [ ] Logs/timestamps anexados e sensores registrados em `.ai-doc/data/quality/last-sensors.json`.
- [ ] Task documenta quais módulos foram corrigidos e eventuais follow-ups restantes.

## 🔗 Referências & Evidências
- Task origem: `done/AI-ORIONZEN--TASK-20260105--qualidade-proativa.md` (seção "Execuções Piloto" #2).
- Relatórios: `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/dashboard-report.md`, `docs/99--metrics/dashboard.md`.
- Script sensores: `.ai-doc/kernel/scripts/quality/run-sensors.js` (versão com bundles e execução automática).
