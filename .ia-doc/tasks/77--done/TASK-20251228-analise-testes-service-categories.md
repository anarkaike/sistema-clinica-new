---
type: task-feature
title: Análise de Cobertura de Testes - Service Categories
subtitle: Cobertura Service Categories
description: Identificação de gaps de cobertura de testes e proposta de melhorias para Service Categories.
author: Sistema Clínica Team
status: draft
---

> 🍞 **Caminho**: [Home](../README.md) > [Análises](./README.md) > Cobertura Service Categories

# 🧪 Análise de Cobertura de Testes: Service Categories

**Identificação de gaps de cobertura de testes e proposta de melhorias para Service Categories.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Draft-gray?style=flat-square)

---

> 🔗 **Relacionados**: [Padrões de Testes](../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)
> 📑 **Índice**: [Resumo](#-resumo-executivo) • [Componentes](#-análise-detalhada-por-componente) • [Integração](#-testes-de-integração-faltantes) • [Priorização](#-priorização-de-implementação) • [Plano](#-plano-de-implementação-sugerido)

## 🎯 Objetivo
Identificar gaps de cobertura de testes e propor melhorias para Service Categories.

## 📚 Contexto
- Service Categories é uma entidade fundamental para a organização de serviços.
- Baixa cobertura de testes identificada, necessitando de um plano de ação.

## 📊 Resumo Executivo

### Testes Existentes

#### ✅ Feature Tests (3 arquivos)
- `ServiceCategoriesCrudTest.php` - CRUD básico (list, create, update, delete, multi-tenant)
- `ServiceCategoriesFallbackTest.php` - Fallback de tradução
- `ServiceCategoriesControllerTest.php` - Traduções de categorias e serviços

#### ✅ Unit Tests (1 arquivo)
- `ServiceCategoryServiceTest.php` - Service com traduções e upload de imagem (11 testes)

### Cobertura Atual Estimada: ~40%

---

## 🔍 Análise Detalhada por Componente

### 1. Model: `ServiceCategory`

**Status:** ⚠️ **SEM TESTES UNITÁRIOS**

**Funcionalidades do Model:**
- Relacionamentos: `marketVertical()`, `business()`, `businessUnit()`, `services()`
- Traits: `HasTranslations`, `SoftDeletes`, `TenantOwned`
- Primary Key customizada: `service_categorie_id`
- Casts: `is_active` (boolean), timestamps

**Gaps Identificados:**
- ❌ Testes de relacionamentos
- ❌ Testes de scopes (TenantOwned)
- ❌ Testes de soft delete
- ❌ Testes de traduções no model
- ❌ Testes de casts

**Testes Necessários:**
```php
// tests/Unit/Models/ServiceCategoryTest.php
- test_belongs_to_market_vertical()
- test_belongs_to_business()
- test_belongs_to_business_unit()
- test_has_many_services()
- test_soft_deletes()
- test_tenant_owned_scope()
- test_translations()
- test_casts_is_active_to_boolean()
```

---

### 2. Repository: `ServiceCategoryRepository`

**Status:** ❌ **SEM TESTES**

**Métodos:**
- `all()` - Retorna paginação
- `find($id)` - Busca por ID
- `create(array $data)` - Cria novo registro
- `update($id, array $data)` - Atualiza registro
- `delete($id)` - Deleta registro (soft delete)
- `query()` - Retorna Builder

**Gaps Identificados:**
- ❌ Todos os métodos do repository sem testes
- ❌ Testes de paginação
- ❌ Testes de retorno null quando não encontra
- ❌ Testes de soft delete

**Testes Necessários:**
```php
// tests/Unit/Repositories/ServiceCategoryRepositoryTest.php
- test_all_returns_paginated_results()
- test_find_returns_model_when_exists()
- test_find_returns_null_when_not_exists()
- test_create_creates_new_model()
- test_update_modifies_existing_model()
- test_update_returns_false_when_not_found()
- test_delete_soft_deletes_model()
- test_query_returns_builder()
```

---

### 3. Service: `ServiceCategoryService`

**Status:** ✅ **PARCIALMENTE COBERTO** (11 testes)

**Métodos:**
- ✅ `createWithTranslation()` - Testado
- ✅ `updateWithTranslation()` - Testado
- ✅ `handleImageUpload()` - Testado
- ⚠️ `getCategoriesWithServices()` - Testado parcialmente

**Gaps Identificados:**
- ⚠️ `getCategoriesWithServices()` - Falta testar:
  - Retorno vazio quando não há categorias
  - Retorno vazio quando não há serviços
  - Agrupamento correto de serviços por categoria
  - Preço dos serviços formatado corretamente
  - Locale específico passado como parâmetro
- ❌ Tratamento de erros no upload (exceções)
- ❌ Validação de formato de arquivo
- ❌ Testes de performance com muitos dados

**Testes Adicionais Necessários:**
```php
// Adicionar em tests/Unit/Services/ServiceCategoryServiceTest.php
- test_get_categories_with_services_returns_empty_when_no_categories()
- test_get_categories_with_services_returns_empty_items_when_no_services()
- test_get_categories_with_services_groups_services_correctly()
- test_get_categories_with_services_formats_price_correctly()
- test_get_categories_with_services_uses_specific_locale()
- test_handle_image_upload_validates_file_type()
- test_handle_image_upload_handles_storage_exception()
```

---

### 4. Controller: `ServiceCategoryController`

**Status:** ⚠️ **COBERTURA PARCIAL**

**Métodos:**
- ✅ `index()` - Testado indiretamente via CRUD
- ✅ `store()` - Testado parcialmente
- ✅ `update()` - Testado parcialmente
- ✅ `destroy()` - Testado parcialmente
- ❌ `sync()` - **NÃO TESTADO**
- ❌ `show()` - Não testado isoladamente

**Gaps Identificados:**

#### Endpoint `sync()` - CRÍTICO
- ❌ Sincronização com `updated_since`
- ❌ Sincronização com `exclude_ids`
- ❌ Retorno de IDs e deleted_at
- ❌ Filtro por business_id
- ❌ Performance com muitos registros

#### Validações de Request
- ❌ Validação de `color` (regex `#RRGGBB`)
- ❌ Validação de `image` (string max 500)
- ❌ Validação de `icon` (string max 100)
- ❌ Validação de `market_vertical_id` (exists)
- ❌ Validação de `business_unit_id` (exists)
- ❌ Validação de `is_active` (boolean)

#### Autorização
- ⚠️ Policy testada parcialmente (apenas multi-tenant)
- ❌ Testes específicos de Policy

**Testes Necessários:**
```php
// tests/Feature/Api/ServiceCategoryControllerTest.php (novo ou expandir)
- test_sync_returns_categories_updated_since_date()
- test_sync_excludes_specified_ids()
- test_sync_includes_deleted_at()
- test_sync_filters_by_business_id()
- test_sync_handles_empty_results()
- test_store_validates_color_format()
- test_store_validates_image_max_length()
- test_store_validates_icon_max_length()
- test_store_validates_market_vertical_exists()
- test_store_validates_business_unit_exists()
- test_update_validates_color_format()
- test_show_returns_single_category()
- test_show_returns_404_when_not_found()
```

---

### 5. Request: `ServiceCategoryRequest`

**Status:** ❌ **SEM TESTES**

**Regras de Validação:**
- `commonRules()` - Regras comuns
- `storeRules()` - Regras para criação (vazio)
- `updateRules()` - Regras para atualização

**Gaps Identificados:**
- ❌ Testes de validação de todos os campos
- ❌ Testes de regras específicas (color regex, exists, etc.)
- ❌ Testes de mensagens de erro customizadas
- ❌ Testes de regras condicionais

**Testes Necessários:**
```php
// tests/Unit/Http/Requests/ServiceCategoryRequestTest.php
- test_store_requires_name()
- test_store_validates_name_max_length()
- test_store_validates_color_regex()
- test_store_validates_image_max_length()
- test_store_validates_icon_max_length()
- test_store_validates_market_vertical_exists()
- test_store_validates_business_id_exists()
- test_store_validates_business_unit_exists()
- test_store_validates_is_active_boolean()
- test_update_allows_optional_fields()
- test_update_validates_color_regex_when_provided()
```

---

### 6. Policy: `ServiceCategoryPolicy`

**Status:** ❌ **SEM TESTES**

**Funcionalidade:**
- Usa `EnforcesTenantOwnership` trait
- Autorização baseada em business_id

**Gaps Identificados:**
- ✅ Testes de `create()`
- ✅ Testes de `update()`
- ✅ Testes de `delete()`
- ✅ Testes de `view()`
- ✅ Testes de multi-tenant isolation

**Testes Necessários:**
```php
// tests/Unit/Policies/ServiceCategoryPolicyTest.php
- test_user_can_create_category_in_own_business()
- test_user_cannot_create_category_in_other_business()
- test_user_can_update_category_in_own_business()
- test_user_cannot_update_category_in_other_business()
- test_user_can_delete_category_in_own_business()
- test_user_cannot_delete_category_in_other_business()
- test_user_can_view_category_in_own_business()
- test_user_cannot_view_category_in_other_business()
```

---

### 7. Resource: `ServiceCategoryResource`

**Status:** ❌ **SEM TESTES**

**Funcionalidade:**
- Transforma model para array JSON
- Formata timestamps (iso)
- Mapeia `service_categorie_id` para `id`

**Gaps Identificados:**
- ❌ Testes de transformação de dados
- ❌ Testes de formatação de timestamps
- ❌ Testes de campos opcionais (null)
- ❌ Testes de boolean casting

**Testes Necessários:**
```php
// tests/Unit/Http/Resources/ServiceCategoryResourceTest.php
- test_resource_returns_correct_structure()
- test_resource_maps_service_categorie_id_to_id()
- test_resource_formats_timestamps_as_iso()
- test_resource_handles_null_optional_fields()
- test_resource_casts_is_active_to_boolean()
- test_resource_includes_all_fields()
```

---

### 8. Observer: `ServiceCategoryObserver`

**Status:** ❌ **SEM TESTES**

**Funcionalidade:**
- Eventos: `created`, `updated`, `deleted`
- Atualmente vazio (sem lógica)

**Gaps Identificados:**
- ⚠️ Observer está vazio, mas deve ser testado para garantir que eventos são disparados
- ❌ Testes de integração quando lógica for adicionada

**Testes Necessários:**
```php
// tests/Unit/Observers/ServiceCategoryObserverTest.php
- test_observer_is_registered()
- test_created_event_is_dispatched()
- test_updated_event_is_dispatched()
- test_deleted_event_is_dispatched()
```

---

### 9. Factory: `ServiceCategoryFactory`

**Status:** ⚠️ **USADO MAS NÃO TESTADO**

**Gaps Identificados:**
- ❌ Testes de geração de dados válidos
- ❌ Testes de estados customizados (se houver)
- ❌ Testes de relacionamentos criados

**Testes Necessários:**
```php
// tests/Unit/Factories/ServiceCategoryFactoryTest.php (opcional)
- test_factory_creates_valid_service_category()
- test_factory_creates_related_business()
- test_factory_creates_related_business_unit()
```

---

## 🎯 Testes de Integração Faltantes

### Fluxos Complexos Não Testados

1. **Fluxo Completo de Criação com Tradução e Upload**
   ```php
   - test_create_category_with_translation_and_image_upload()
   - test_create_category_with_translation_and_image_url()
   - test_create_category_creates_translation_in_correct_locale()
   ```

2. **Fluxo de Atualização com Remoção de Imagem**
   ```php
   - test_update_category_replaces_old_image()
   - test_update_category_keeps_old_image_when_not_provided()
   - test_update_category_updates_translation()
   ```

3. **Relacionamentos e Cascatas**
   ```php
   - test_delete_category_soft_deletes_related_services()
   - test_category_with_services_can_be_soft_deleted()
   - test_restore_category_restores_related_services()
   ```

4. **Sincronização Offline**
   ```php
   - test_sync_returns_only_updated_categories()
   - test_sync_excludes_specified_ids()
   - test_sync_includes_deleted_records()
   - test_sync_performance_with_large_dataset()
   ```

5. **Multi-tenant Completo**
   ```php
   - test_user_sees_only_own_business_categories()
   - test_user_cannot_access_other_business_categories()
   - test_user_can_filter_by_business_unit()
   ```

---

## 📈 Priorização de Implementação

### 🔴 **CRÍTICO (Alta Prioridade)**

1. **ServiceCategoryRepositoryTest** - Repository é usado em todos os fluxos
2. **ServiceCategoryRequestTest** - Validações são críticas para segurança
3. **ServiceCategoryPolicyTest** - Autorização é crítica para segurança
4. **Testes do endpoint `sync()`** - Funcionalidade crítica não testada

### 🟡 **IMPORTANTE (Média Prioridade)**

5. **ServiceCategoryResourceTest** - Garantir formato correto da API
6. **Testes adicionais do Service** - Completar cobertura do service
7. **Testes de integração de fluxos complexos** - Garantir funcionamento end-to-end

### 🟢 **DESEJÁVEL (Baixa Prioridade)**

8. **ServiceCategoryTest (Model)** - Testes de relacionamentos e scopes
9. **ServiceCategoryObserverTest** - Quando lógica for adicionada
10. **ServiceCategoryFactoryTest** - Opcional, mas útil

---

## 📋 Plano de Implementação Sugerido

### Fase 1: Testes Críticos (Semana 1)
- [ ] `ServiceCategoryRepositoryTest` - 8 testes
- [ ] `ServiceCategoryRequestTest` - 12 testes
- [ ] `ServiceCategoryPolicyTest` - 8 testes
- [ ] Testes do endpoint `sync()` - 6 testes

**Total:** ~34 testes

### Fase 2: Testes Importantes (Semana 2)
- [ ] `ServiceCategoryResourceTest` - 6 testes
- [ ] Testes adicionais do `ServiceCategoryService` - 7 testes
- [ ] Testes de integração de fluxos complexos - 8 testes

**Total:** ~21 testes

### Fase 3: Testes Desejáveis (Semana 3)
- [ ] `ServiceCategoryTest` (Model) - 8 testes
- [ ] `ServiceCategoryObserverTest` - 4 testes
- [ ] Melhorias e refinamentos

**Total:** ~12 testes

**Total Geral:** ~67 novos testes

---

## 📊 Métricas de Cobertura Esperadas

### Antes
- **Feature Tests:** 3 arquivos, ~10 cenários
- **Unit Tests:** 1 arquivo, 11 testes
- **Cobertura Estimada:** ~40%

### Depois (Meta)
- **Feature Tests:** 4 arquivos, ~25 cenários
- **Unit Tests:** 7 arquivos, ~78 testes
- **Cobertura Esperada:** ~85-90%

---

## 🔗 Referências

- Padrões de testes: `docs/padroes-testes/`
- Exemplo de Repository Test: `tests/Unit/Repositories/ServiceRepositoryTest.php`
- Exemplo de Service Test: `tests/Unit/Services/ServiceCategoryServiceTest.php`
- Documentação de cobertura: `docs/padroes-testes/services-coverage-plan.md`

---

## ✅ Checklist de Implementação

### Testes Unitários
- [ ] `tests/Unit/Models/ServiceCategoryTest.php`
- [ ] `tests/Unit/Repositories/ServiceCategoryRepositoryTest.php`
- [ ] `tests/Unit/Services/ServiceCategoryServiceTest.php` (expandir)
- [ ] `tests/Unit/Http/Requests/ServiceCategoryRequestTest.php`
- [ ] `tests/Unit/Policies/ServiceCategoryPolicyTest.php`
- [ ] `tests/Unit/Http/Resources/ServiceCategoryResourceTest.php`
- [ ] `tests/Unit/Observers/ServiceCategoryObserverTest.php`

### Testes de Feature
- [ ] `tests/Feature/Api/ServiceCategoryControllerTest.php` (expandir)
- [ ] `tests/Feature/ServiceCategoriesCrudTest.php` (expandir)
- [ ] `tests/Feature/ServiceCategoriesSyncTest.php` (novo)

### Testes de Integração
- [ ] `tests/Integration/ServiceCategoryFlowTest.php` (novo)

---

**Próximos Passos:** Focar em testes de média/baixa prioridade ou outras entidades com gaps maiores - testes críticos já estão implementados.



## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

