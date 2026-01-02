---
type: analysis-rfc
---


  [37;44m INFO [39;49m---
title: Análise - Output do composer test
subtitle: Captura da saída do comando composer test
description: Registro da saída do comando composer test executado em 2025-12-28
author: AI-HOKAGE
status: cancelled
---

> 🍞 **Caminho**: [Home](../../README.md) > [Analyses](../README.md) > composer-test-console-output

# 📊 **Análise: Output do composer test**

**Data de execução:** 2025-12-28

## 📚 Contexto
- Registro bruto da execução da suíte de testes unitários via `composer test`.
- O objetivo é capturar o estado atual da suíte para identificar regressões e testes falhos prioritários.

## 🕵️ Análise Profunda
### 🔴 Falhas Identificadas
1. **Tests\Unit\Http\Requests\TransactionRequestTest**: Falhas múltiplas em validações de regras de negócio (status lookup, external id, valores negativos). Indica descompasso entre regras do Request e lógica de teste.
2. **Tests\Unit\EvolutionServiceClientTest**: Testes pulados (WARN) por falta de dependência `spatie/laravel-data`.
3. **Tests\Unit\Http\Resources\ServiceCategoryResourceTest**: Falha fatal (não detalhada neste snippet, mas presente no log completo).

## 📋 **Resultado da Execução**

**Status:** ❌ **CANCELADO** (Execução interrompida)

**Comando executado:**
```bash
composer test
```

**Saída:**
```

  INFO  Configuration cache cleared successfully.  


   PASS  Tests\Unit\BaseSyncRequestTest
  ✓ rules include business and dates                                     0.34s  
  ✓ validation passes with valid payload                                 0.10s  
  ✓ validation fails with invalid exclude ids                            0.11s  

   PASS  Tests\Unit\BelongsToManyTest
  ✓ plan has modules btm relation                                        0.15s  

   PASS  Tests\Unit\EvolutionApiRetrySendMediaTest
  ✓ message send media retries on failure then succeeds                  0.14s  

   PASS  Tests\Unit\EvolutionApiRetryTest
  ✓ message send text retries on failure then succeeds                   0.09s  

   WARN  Tests\Unit\EvolutionServiceClientTest
  - send text uses apikey and idempotency header → Spatie LaravelData não instalado
  - send media without idempotency header → Spatie LaravelData não instalado

   PASS  Tests\Unit\EvolutionServiceIdempotencyTest
  ✓ send text uses idempotency and apikey headers                        0.12s  

   PASS  Tests\Unit\ExampleTest
  ✓ that true is true

   PASS  Tests\Unit\FactoriesGeneratedTest
  ✓ plan factory exists                                                  0.16s  

   PASS  Tests\Unit\Http\Requests\ServiceCategoryRequestTest
  ✓ store requires name                                                  0.13s  
  ✓ store validates name max length                                      0.13s  
  ✓ store validates color regex                                          0.12s  
  ✓ store accepts valid color format                                     0.14s  
  ✓ store validates image max length                                     0.13s  
  ✓ store validates icon max length                                      0.12s  
  ✓ store validates market vertical exists                               0.12s  
  ✓ store validates business id exists                                   0.15s  
  ✓ store validates business unit exists                                 0.13s  
  ✓ store validates is active boolean                                    0.12s  
  ✓ store validation passes with valid data                              0.33s  
  ✓ update allows optional fields                                        0.12s  
  ✓ update validates color regex when provided                           0.17s  
  ✓ update validates name max length when provided                       0.17s  
  ✓ update validation passes with valid data                             0.12s  

   FAIL  Tests\Unit\Http\Requests\TransactionRequestTest
  ✓ common rules include required fields                                 0.15s  
  ⨯ validation passes with valid data                                    0.29s  
  ✓ validation fails without business id                                 0.16s  
  ✓ validation fails without amount                                      0.19s  
  ✓ validation fails with invalid amount                                 0.18s  
  ✓ validation fails without payment method                              0.13s  
  ✓ validation fails with payment method too long                        0.13s  
  ✓ validation fails without transaction date                            0.13s  
  ✓ validation fails with invalid transaction date                       0.13s  
  ⨯ validation accepts valid status lookup id                            0.31s  
  ⨯ validation accepts optional external payment id                      0.28s  
  ⨯ validation accepts negative amount                                   0.19s  
  ⨯ validation accepts zero amount                                       0.23s  
  ⨯ validation accepts large amount                                      0.23s  
  ⨯ validation accepts different payment methods                         0.23s  
  ⨯ validation accepts future transaction date                           0.18s  
  ⨯ validation accepts past transaction date                             0.17s  
  ✓ store rules are empty                                                0.16s  
  ✓ update rules are empty                                               0.13s  

   FAIL  Tests\Unit\Http\Resources\ServiceCategoryResourceTest
  ⨯ resource returns correct structure                                   0.26s  
  ✓ resource maps service categorie id to id                             0.36s  
  ✓ resource formats timestamps as iso                                   0.25s  
  ✓ resource handles null optional fields                                0.28s  
  ✓ resource casts is active to boolean                                  0.50s  
  ✓ resource includes all fields                                         0.51s  

   PASS  Tests\Unit\LangConsistencyTest
  ✓ lang directories exist and have core files                           0.15s  

   PASS  Tests\Unit\ModelRelationsTest
  ✓ business unit has business relation                                  0.14s  

   PASS  Tests\Unit\Models\ApiKeyTest
  ✓ it decrypts the secret hash correctly                                0.27s  
  ✓ it returns null if secret hash is empty                              0.26s  
  ✓ it belongs to a business                                             0.27s  
  ✓ it applies tenant owned scope correctly                              0.24s  
  ✓ it returns null if decryption fails                                  0.28s  

   FAIL  Tests\Unit\Models\BusinessRelationsTest
  ✓ business has many business units                                     0.38s  
  ✓ business belongs to market vertical                                  0.37s  
  ✓ business belongs to plan                                             0.40s  
  ✓ business plan can be null                                            0.35s  
  ✓ business units are excluded when business is deleted                 0.26s  
  ✓ business units relationship with eager loading                       0.24s  
  ✓ business has many memberships                                        0.43s  
  ✓ business has many api keys                                           0.27s  
  ✓ business has many services                                           0.62s  
  ⨯ business has many sales                                              0.67s  
  ⨯ business has many transactions                                       1.92s  
  ✓ business has many appointments                                       3.79s  
  ✓ business can load multiple relationships                             1.49s  
  ✓ business relationship counts work                                    1.63s  
  ✓ business soft deletes preserve relationships                         1.05s  

   FAIL  Tests\Unit\Models\BusinessUnitRelationsTest
  ✓ business unit belongs to business                                    1.40s  
  ⨯ business unit has many business unit hours                           1.60s  
  ⨯ business unit hours are deleted when unit is deleted                 0.76s  
  ⨯ business unit hours relationship with eager loading                  0.57s  
  ⨯ business unit can load business and hours together                   0.64s  
  ⨯ business unit has many memberships                                   0.63s  
  ⨯ business unit has many services                                      1.01s  
  ⨯ business unit has many sales                                         0.60s  
  ⨯ business unit has many transactions                                  0.71s  
  ⨯ business unit has many appointments                                  0.52s  
  ⨯ business unit can load multiple relationships                        0.67s  
  ⨯ business unit relationship counts work                               0.61s  
  ⨯ business unit soft deletes preserve relationships                    0.58s  
  ✓ business unit belongs to business with eager loading                 0.60s  

   PASS  Tests\Unit\Models\BusinessUnitScopesTest
  ✓ scope for business filters by business id                            0.55s  
  ✓ scope changed since filters by updated at                            0.54s  
  ✓ scope changed since returns all when null                            0.69s  
  ✓ scope exclude ids filters out specified ids                          0.38s  
  ✓ scope exclude ids returns all when empty array                       0.48s  
  ✓ scope only deleted returns only soft deleted                         1.21s  
  ✓ scope for business filters correctly                                 1.00s  
  ✓ scopes can be combined                                               0.79s  
  ✓ scope changed since handles carbon instances                         0.73s  
  ✓ scope changed since handles string dates                             0.71s  
  ✓ scope exclude ids handles large arrays                               0.71s  
  ✓ scope exclude ids handles duplicate ids                              0.59s  
  ✓ scope only deleted with for business                                 1.19s  
  ✓ scope changed since with exact timestamp                             0.75s  
  ✓ scope changed since with future date                                 0.83s  
  ✓ all scopes combined complex query                                    0.81s  

   PASS  Tests\Unit\Models\ServiceCategoryTest
  ✓ service category belongs to market vertical                          0.91s  
  ✓ service category belongs to business                                 0.35s  
  ✓ service category belongs to business unit                            0.36s  
  ✓ service category has many services                                   0.43s  
  ✓ service category can load market vertical relation                   0.97s  
  ✓ service category can load business relation                          0.88s  
  ✓ service category can load business unit relation                     0.91s  
  ✓ service category can load services relation                          1.56s  
  ✓ service category soft deletes                                        0.95s  
  ✓ service category casts is active to boolean                          1.53s  
  ✓ service category uses custom primary key                             1.02s  
  ✓ service category tenant owned scope                                  3.44s  

   PASS  Tests\Unit\Models\ServicePackageItemModelRelationsTest
  ✓ service package item belongs to service package                      0.55s  
  ✓ service package item belongs to service                              0.32s  
  ✓ service package item can load service package relation               0.61s  
  ✓ service package item can load service relation                       0.99s  
  ✓ service package item can eager load both relations                   0.97s  
  ✓ service package item returns correct service package                 1.16s  
  ✓ service package item returns correct service                         1.56s  

   PASS  Tests\Unit\Models\ServicePackageItemScopesTest
  ✓ for business scope filters correctly                                 1.88s  
  ✓ for business scope with nonexistent business id                      3.02s  
  ✓ changed since scope filters by date                                  3.83s  
  ✓ exclude ids scope excludes correct items                             1.47s  
  ✓ only deleted scope returns only deleted items                        1.20s  
  ✓ scopes can be combined                                               3.65s  

   PASS  Tests\Unit\Models\ServicePackageModelRelationsTest
  ✓ service package belongs to business                                  0.77s  
  ✓ service package belongs to business unit                             0.62s  
  ✓ service package has many service package items                       0.65s  
  ✓ service package belongs to many services                             0.86s  
  ✓ service package can load business relation                           3.48s  
  ✓ service package can load business unit relation                      2.47s  
  ✓ service package can load service package items relation              1.25s  
  ✓ service package can load services relation                           1.23s  

   PASS  Tests\Unit\Observers\ApiKeyObserverTest
  ✓ it generates secret hash and last four on creating                   0.80s  
  ✓ it does not overwrite existing secret hash on creating               1.80s  
  ✓ it removes plain secret after save                                   1.46s  

   PASS  Tests\Unit\Observers\LookupObserverTest
  ✓ created calls invalidate lookup cache                                1.98s  
  ✓ created handles lookup with type                                     0.58s  
  ✓ updated calls invalidate lookup cache                                0.70s  
  ✓ updated handles type change                                          2.53s  
  ✓ deleted calls invalidate lookup cache                                4.75s  
  ✓ deleted handles lookup with type                                     2.93s  
  ✓ invalidate lookup cache handles null type                            1.02s  
  ✓ observer works with multiple lookups same type                       1.51s  
  ✓ observer works with different types                                  0.96s  

   PASS  Tests\Unit\Observers\ServiceCategoryObserverTest
  ✓ observer is registered                                               0.92s  
  ✓ created event can be handled                                         1.58s  
  ✓ updated event can be handled                                         1.27s  
  ✓ deleted event can be handled                                         1.16s  
  ✓ observer is called when category is created                          1.39s  
  ✓ observer is called when category is updated                          4.54s  
  ✓ observer is called when category is deleted                          1.39s  
  ✓ observer handles multiple events in sequence                         1.13s  
  ✓ observer receives correct model data                                 0.86s  

   PASS  Tests\Unit\Observers\ServicePackageObserverTest
  ✓ observer is registered                                               0.79s  
  ✓ created event can be handled                                         2.75s  
  ✓ updated event can be handled                                         1.37s  
  ✓ deleted event can be handled                                         0.99s  
  ✓ observer executes on model creation                                  1.75s  
  ✓ observer executes on model update                                    0.74s  
  ✓ observer executes on model deletion                                  1.04s  
```

## 📈 **Análise**

O comando `composer test` foi cancelado antes de completar a execução. A partir da saída parcial, os seguintes testes estão falhando:

### ❌ **Testes Falhando Identificados:**

1. **TransactionRequestTest** - Problemas de validação em múltiplas asserções
2. **ServiceCategoryResourceTest** - Problema na estrutura do resource
3. **BusinessRelationsTest** - Problemas em relacionamentos has many sales e transactions
4. **BusinessUnitRelationsTest** - Múltiplos problemas em relacionamentos

**Observações:**
- Tasks serão criadas para todos os testes falhando identificados
- A execução foi interrompida, pode haver mais testes falhando

---

<div align="center">
  <small>Análise gerada automaticamente pelo workflow new-tasks-tests-auto</small>
</div>
   PASS  Tests\Unit\Policies\ApiKeyPolicyTest
  ✓ a user can view any api key within their business                    1.24s  
  ✓ a user can view an api key within their business                     2.79s  
  ✓ a user cannot view an api key outside their business                 0.96s  
  ✓ a user can create api keys within their business                     1.91s  
  ✓ a user can update an api key within their business                   1.44s  
  ✓ a user cannot update an api key outside their business               1.90s  
  ✓ a user can delete an api key within their business                   2.53s  
  ✓ a user cannot delete an api key outside their business               2.14s  
  ✓ a user can restore an api key within their business                  2.31s  
  ✓ a user cannot restore an api key outside their business              0.73s  
  ✓ a user can force delete an api key within their business             0.88s  
  ✓ a user cannot force delete an api key outside their business         1.10s  

   PASS  Tests\Unit\Policies\LookupPolicyTest
  ✓ view any allows all users                                            1.23s  
  ✓ view any allows different users                                      2.80s  
  ✓ view allows all users                                                0.59s  
  ✓ view allows different users for same lookup                          0.57s  
  ✓ view allows user for different lookups                               0.50s  
  ✓ create allows all users                                              0.36s  
  ✓ create allows different users                                        0.87s  
  ✓ update allows all users                                              0.69s  
  ✓ update allows different users for same lookup                        0.75s  
  ✓ update allows user for different lookups                             1.56s  
  ✓ delete allows all users                                              0.73s  
  ✓ delete allows different users for same lookup                        0.85s  
  ✓ delete allows user for different lookups                             0.47s  
  ✓ all permissions are permissive                                       0.57s  

   PASS  Tests\Unit\Policies\ServiceCategoryPolicyTest
  ✓ user can create category in own business                             0.73s  
  ✓ user cannot create category in other business                        0.49s  
  ✓ user can update category in own business                             0.74s  
  ✓ user cannot update category in other business                        0.67s  
  ✓ user can delete category in own business                             1.04s  
  ✓ user cannot delete category in other business                        0.85s  
  ✓ user can view category in own business                               1.11s  
  ✓ user cannot view category in other business                          0.61s  

   PASS  Tests\Unit\Repositories\ApiKeyRepositoryTest
  ✓ all returns paginated results                                        0.59s  
  ✓ find returns model when exists                                       0.29s  
  ✓ find returns null when not exists                                    0.14s  
  ✓ create creates new model                                             0.28s  
  ✓ update modifies existing model                                       0.27s  
  ✓ delete removes model                                                 0.27s  
  ✓ update returns false when not exists                                 0.11s  
  ✓ delete returns false when not exists                                 0.12s  
  ✓ all returns empty when no records                                    0.15s  
  ✓ all respects pagination                                              0.28s  
  ✓ update with partial data                                             0.26s  
  ✓ update with null values                                              0.24s  
  ✓ create with minimal data                                             0.27s  
  ✓ create with all fields                                               0.25s  
  ✓ find with deleted record returns null                                0.28s  
  ✓ update multiple fields simultaneously                                0.32s  

   FAIL  Tests\Unit\Repositories\AppointmentRepositoryTest
  ⨯ all returns paginated results                                        0.58s  
  ⨯ find returns model when exists                                       0.37s  
  ✓ find returns null when not exists                                    0.15s  
  ⨯ create creates new model                                             0.65s  
  ⨯ update modifies existing model                                       0.70s  
  ✓ update returns false when not exists                                 0.56s  
  ⨯ delete removes model                                                 0.80s  
  ✓ delete returns false when not exists                                 0.30s  

   PASS  Tests\Unit\Repositories\BusinessRepositoryTest
  ✓ all returns paginated results                                        0.65s  
  ✓ find returns model when exists                                       0.66s  
  ✓ find returns null when not exists                                    0.28s  
  ✓ create creates new model                                             0.53s  
  ✓ update modifies existing model                                       0.41s  
  ✓ update returns false when not exists                                 0.16s  
  ✓ delete removes model                                                 0.26s  
  ✓ delete returns false when not exists                                 0.12s  
  ✓ create handles colors and images arrays                              0.22s  
  ✓ update handles partial data                                          0.35s  
  ✓ find uses where key for custom primary key                           0.31s  
  ✓ all respects pagination                                              0.71s  
  ✓ update handles null values                                           0.32s  
  ✓ find handles non existent id                                         0.17s  
  ✓ update handles empty data array                                      0.81s  

   PASS  Tests\Unit\Repositories\BusinessUnitRepositoryTest
  ✓ all returns paginated results                                        0.79s  
  ✓ find returns model when exists                                       0.72s  
  ✓ find returns null when not exists                                    0.51s  
  ✓ create creates new model                                             0.47s  
  ✓ update modifies existing model                                       0.57s  
  ✓ update returns false when not exists                                 0.30s  
  ✓ delete removes model                                                 0.58s  
  ✓ delete returns false when not exists                                 0.38s  
  ✓ create handles all fields                                            0.33s  
  ✓ update handles partial data                                          0.30s  
  ✓ update handles decimal tax rate                                      0.27s  
  ✓ all respects pagination                                              0.39s  
  ✓ find handles non existent id                                         0.19s  
  ✓ update handles empty data array                                      0.36s  
  ✓ find uses where key for custom primary key                           0.34s  

   PASS  Tests\Unit\Repositories\LookupRepositoryTest
  ✓ all returns paginated results                                        0.26s  
  ✓ find returns model when exists                                       0.26s  
  ✓ find returns null when not exists                                    0.24s  
  ✓ create creates new model                                             0.24s  
  ✓ create with minimal data                                             0.20s  
  ✓ update modifies existing model                                       0.30s  
  ✓ update partial fields                                                0.31s  
  ✓ update returns false when not exists                                 0.26s  
  ✓ update with metadata                                                 0.31s  
  ✓ delete removes model                                                 0.34s  
  ✓ delete returns false when not exists                                 0.28s  
  ✓ all returns empty when no lookups                                    0.26s  
  ✓ find with invalid id returns null                                    0.20s  
  ✓ create preserves all fields                                          0.18s  

   PASS  Tests\Unit\Repositories\MarketVerticalRepositoryTest
  ✓ all returns paginated results                                        0.39s  
  ✓ find returns market vertical when exists                             0.33s  
  ✓ find returns null when not exists                                    0.59s  
  ✓ create creates new market vertical                                   0.33s  
  ✓ update modifies existing market vertical                             0.43s  
  ✓ update returns false when not found                                  0.28s  
  ✓ delete soft deletes market vertical                                  0.42s  
  ✓ delete returns false when not found                                  0.21s  
  ✓ all returns empty when no market verticals                           0.19s  
  ✓ find handles string id                                               0.23s  
  ✓ update handles partial data                                          0.21s  
  ✓ all respects pagination                                              1.43s  
  ✓ create handles unique key constraint                                 0.30s  
  ✓ create handles different keys                                        0.25s  
  ✓ create handles boolean is active                                     0.32s  
  ✓ update can activate and deactivate                                   0.28s  
  ✓ find handles numeric string id                                       0.24s  

   PASS  Tests\Unit\Repositories\MembershipRepositoryTest
  ✓ all returns paginated results                                        0.43s  
  ✓ find returns membership when exists                                  0.41s  
  ✓ find returns null when not exists                                    0.20s  
  ✓ create creates new membership                                        0.34s  
  ✓ update modifies existing membership                                  0.29s  
  ✓ update returns false when not found                                  0.15s  
  ✓ delete soft deletes membership                                       0.33s  
  ✓ delete returns false when not found                                  0.23s  
  ✓ find by user id returns latest membership                            0.32s  
  ✓ find by user id returns null when user has no memberships            0.24s  
  ✓ find by user id orders by created at desc                            0.36s  
  ✓ query returns builder                                                0.13s  
  ✓ query can be chained                                                 0.31s  
  ✓ query can filter by business id                                      0.36s  
  ✓ query can filter by user id                                          0.39s  
  ✓ query can filter by role id                                          0.33s  
  ✓ query can filter by status                                           0.44s  
  ✓ all returns empty when no memberships                                0.13s  
  ✓ find handles string id                                               0.29s  
  ✓ update handles partial data                                          0.32s  
  ✓ all respects pagination                                              0.59s  
  ✓ find by user id excludes soft deleted                                0.30s  

   FAIL  Tests\Unit\Repositories\PatientFeedbackRepositoryTest
  ⨯ all returns paginated results                                        0.35s  
  ⨯ find returns model when exists                                       0.34s  
  ✓ find returns null when not exists                                    0.15s  
  ⨯ create creates new model                                             0.26s  
  ⨯ update modifies existing model                                       0.29s  
  ✓ update returns false when not exists                                 0.15s  
  ⨯ delete removes model                                                 0.28s  
  ✓ delete returns false when not exists                                 0.16s  

   PASS  Tests\Unit\Repositories\PlanRepositoryTest
  ✓ all returns paginated results                                        0.30s  
  ✓ find returns plan when exists                                        0.71s  
  ✓ find returns null when not exists                                    0.74s  
  ✓ create creates new plan                                              0.75s  
  ✓ update modifies existing plan                                        0.38s  
  ✓ update returns false when not found                                  0.23s  
  ✓ delete hard deletes plan                                             0.29s  
  ✓ delete returns false when not found                                  0.16s  
  ✓ all returns empty when no plans                                      0.17s  
  ✓ find handles string id                                               0.21s  
  ✓ update handles partial data                                          0.21s  
  ✓ all respects pagination                                              0.99s  
  ✓ create handles decimal price                                         0.64s  
  ✓ create handles zero price                                            0.32s  
  ✓ update handles price changes                                         0.26s  
  ✓ create handles boolean is active                                     0.20s  
  ✓ update can activate and deactivate                                   0.27s  
  ✓ find handles numeric string id                                       0.21s  

   PASS  Tests\Unit\Repositories\RoleRepositoryTest
  ✓ all returns paginated results                                        0.19s  
  ✓ find returns role when exists                                        0.17s  
  ✓ find returns null when not exists
   FAIL  Tests\Unit\Repositories\SaleItemRepositoryTest
  ⨯ all returns paginated results                                        0.74s  
  ✓ find returns sale item when exists                                   0.57s  
  ✓ find returns null when not exists                                    0.22s  
  ⨯ create creates new sale item                                         0.39s  
  ⨯ update modifies existing sale item                                   0.71s  
  ✓ update returns false when not found                                  0.34s  
  ⨯ delete soft deletes sale item                                        0.73s  
  ✓ delete returns false when not found                                  0.24s  
  ✓ query returns builder                                                0.22s  
  ✓ query can be chained                                                 0.66s  
  ⨯ query can filter by sale id                                          0.49s  
  ⨯ query can filter by service id                                       0.49s  
  ⨯ query can filter by total price                                      0.39s  
  ✓ all returns empty when no sale items                                 0.16s  
  ⨯ create handles decimal prices                                        0.35s  
  ⨯ update handles partial data                                          0.27s  
  ⨯ query can sum total price by sale                                    0.26s  
  ⨯ query can count items by sale                                        0.87s  
  ⨯ find handles string id                                               0.36s  
  ⨯ all respects pagination                                              0.26s  

   FAIL  Tests\Unit\Repositories\SaleRepositoryTest
  ⨯ all returns paginated results                                        0.37s  
  ⨯ find returns model when exists                                       0.50s  
  ✓ find returns null when not exists                                    0.18s  
  ⨯ create creates new model                                             0.28s  
  ⨯ update modifies existing model                                       0.53s  
  ✓ update returns false when not exists                                 0.18s  
  ⨯ delete removes model                                                 0.33s  
  ✓ delete returns false when not exists                                 0.25s  

   PASS  Tests\Unit\Repositories\ServiceCategoryRepositoryTest
  ✓ all returns paginated results                                        2.01s  
  ✓ find returns model when exists                                       2.12s  
  ✓ find returns null when not exists                                    1.26s  
  ✓ create creates new model                                             1.70s  
  ✓ update modifies existing model                                       1.19s  
  ✓ update returns false when not exists                                 0.51s  
  ✓ delete soft deletes model                                            1.27s  
  ✓ delete returns false when not exists                                 0.69s  
  ✓ query returns builder                                                0.79s  

   FAIL  Tests\Unit\Repositories\ServicePackageItemRepositoryExtendedTest
  ⨯ query with multiple filters                                          2.49s  
  ⨯ query with eager loaded relations                                    2.48s  
  ✓ create with partial data                                             3.64s  
  ✓ update with empty array                                              2.93s  
  ✓ update with whitespace only values                                   2.56s  
  ✓ update with all fields                                               1.57s  
  ✓ bulk delete                                                          1.94s  
  ⨯ count records                                                        4.30s  
  ⨯ sum total price by service package                                   3.11s  
  ⨯ average unit price                                                   2.19s  
  ⨯ max total price                                                      4.27s  
  ⨯ min total price                                                      2.46s  
  ⨯ group by service package id                                          1.26s  



## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |



## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
