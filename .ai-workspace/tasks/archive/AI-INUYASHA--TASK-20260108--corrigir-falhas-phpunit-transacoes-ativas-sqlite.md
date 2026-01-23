---
type: task
status: in-progress-progress-progress-progress-progress-progress-progress
priority: medium
owner: AI-INUYASHA (Junio Vitorino)
start_date: 2026-01-08
epic_id: EPIC-slug
---

# Corrigir falhas PHPUnit — transações ativas no SQLite

> **Criado em**: 2026-01-08 | **Solicitante**: Junio Vitorino  
> **Resumo**: Após `composer test`, diversos testes falharam em SQLite com `PDOException: There is already an active transaction`, além de avisos de metadata de doc-comment no PHPUnit 12. Precisamos registrar e tratar todos os casos.

## Contexto
- Ambiente local, suite PHPUnit executada via `composer test`.
- Falhas concentradas em testes de integração/feature com SQLite reclamando de transações já ativas.
- Registrar log bruto e checklist 100% dos testes falhos para acompanhamento.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/40--tech-manual/00--database-migration.md](docs/40--tech-manual/00--database-migration.md) – informações sobre uso de SQLite e transações.

### 🔬 Análises Prévias
- (não há análises vinculadas ainda)

### 📋 Tasks Relacionadas
- (nenhuma vinculada ainda)

### 💻 Arquivos de Código Principais
- `tests/` (feature, integration, unit) – cenários falhando em transações SQLite.
- `config/database.php` – driver e config de testes.
- `tests/TestCase.php` – setup/teardown de transações em testes.

## 📚 Contexto Herdado (Análise)
(n/a)

## ✅ Checklist / Passo a Passo
- [ ] Tests\\Unit\\Jobs\\ProcessFinanceOutboxJobTest > handle marks failed when handler throws
- [ ] Tests\\Unit\\Models\\BusinessRelationsTest > business has many business units
- [ ] Tests\\Unit\\Models\\BusinessRelationsTest > business units relationship with eager loading
- [ ] Tests\\Unit\\Models\\BusinessRelationsTest > business can load multiple relationships
- [ ] Tests\\Unit\\Models\\BusinessRelationsTest > business relationship counts work
- [ ] Tests\\Unit\\Models\\BusinessUnitScopesTest > scope for business filters by business id
- [ ] Tests\\Unit\\Models\\BusinessUnitScopesTest > scope for business filters correctly
- [ ] Tests\\Feature\\UsersListTest > users index filter by role slug
- [ ] Tests\\Feature\\UsersListTest > users index hides admin saas from regular users
- [ ] Tests\\Feature\\UsersResourceHiddenTest > user resource does not expose password
- [ ] Tests\\Feature\\UsersSyncEdgeTest > only deleted since filters correctly
- [ ] Tests\\Feature\\UsersSyncTest > sync returns changed and deleted users
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint accepts payment notification
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint handles subscription notification
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint handles unknown type
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint rejects invalid signature
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint accepts valid signature
- [ ] Tests\\Feature\\Webhooks\\MercadoPagoWebhookTest > webhook endpoint skips validation when ...
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > complete flow create use update revoke delete
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > flow with multiple businesses and isolation
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > sync flow with multiple operations
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > integration observer controller resource
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > concurrent operations on same api key
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > bulk operations performance
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > transaction rollback on error
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > cascade delete when business deleted
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > multiple users same business access
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > complete lifecycle with expiration
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > complete lifecycle with revocation
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > sync with complex scenarios
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > error handling in complete flow
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > resource consistency across endpoints
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > observer integration with controller hooks
- [ ] Tests\\Integration\\ApiKeyIntegrationTest > multiple businesses complex scenario
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > complete registration flow creates all ...
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > registration flow is atomic
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > registration creates usable business structure
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > registration flow with multiple units
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > registration flow creates usable user
- [ ] Tests\\Integration\\BusinessRegistrationFlowTest > registration flow with existing role and ...
- [ ] Tests\\Integration\\BusinessUnitFlowTest > complete unit creation and update flow
- [ ] Tests\\Integration\\BusinessUnitFlowTest > unit update preserves existing hours when not provided
- [ ] Tests\\Integration\\BusinessUnitFlowTest > unit soft delete preserves related data
- [ ] Tests\\Integration\\BusinessUnitFlowTest > complete unit lifecycle with services
- [ ] Tests\\Integration\\BusinessUnitFlowTest > unit update flow with multiple sequential changes
- [ ] Tests\\Integration\\BusinessUnitFlowTest > unit creation with related entities
- [ ] Tests\\Integration\\BusinessUnitFlowTest > unit creation (remaining scenario)
- [ ] Tests\\Integration\\LookupFlowTest > complete lookup lifecycle
- [ ] Tests\\Integration\\LookupFlowTest > lookup used in multiple tenants
- [ ] Tests\\Integration\\LookupFlowTest > lookup repository and api consistency
- [ ] Tests\\Integration\\LookupFlowTest > lookup observer integration
- [ ] Tests\\Integration\\LookupFlowTest > lookup filter and search integration
- [ ] Tests\\Integration\\LookupFlowTest > lookup pagination integration
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > create category with translation and image
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > update category replaces old image
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > update category keeps old image when not provided
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > update category updates translation
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > delete category soft deletes related services
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > get categories with services includes all data
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > complete lifecycle create update delete restore
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > create category with multiple locale translations
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > update category with services preserves relations
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > sync endpoint with multiple operations
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > sync endpoint includes soft deleted items
- [ ] Tests\\Integration\\ServiceCategoryFlowTest > get categories with services handles complex ...

## 📏 Definição de Pronto (DoD)
- [ ] Checklist 100% concluído e todos os testes passam localmente.
- [ ] Ajustes de setup/teardown de transações em SQLite revisados e documentados.
- [ ] Sem warnings de metadata PHPUnit (migrado para attributes onde necessário).
- [ ] Task sincronizada no ClickUp com evidências finais.

## 📢 Observações Finais
- Aviso deprecado PHPUnit: "Metadata found in doc-comment ... PaymentMethodTest::test_accepts_all_supported_methods()".

### Log bruto (recorte)
```text
WARN  Metadata found in doc-comment for method Tests\Unit\Domain\Finance\PaymentMethodTest::test_accepts_all_supported_methods(). Metadata in doc-comments is deprecated and will no longer be supported in PHPUnit 12. Update your test code to use attributes instead.
...
FAILED  Tests\Unit\Jobs\ProcessFinanceOutboxJobTest > handle marks failed when handler throws   PDOException   
There is already an active transaction
...
FAILED  Tests\Feature\UsersListTest > users index filter by role slug                          PDOException   
There is already an active transaction
...
FAILED  Tests\Feature\Webhooks\MercadoPagoWebhookTest > webhook endpoint accepts payment notifi…  PDOException   
There is already an active transaction
...
FAILED  Tests\Integration\ApiKeyIntegrationTest > complete flow create use update revoke delete  PDOException   
There is already an active transaction
...
FAILED  Tests\Integration\ServiceCategoryFlowTest > get categories with services handles comple…  PDOException   
There is already an active transaction

Tests:    1268 failed, 2 skipped, 774 passed (1917 assertions)
Duration: 705.78s
```
