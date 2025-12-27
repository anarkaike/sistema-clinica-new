---
title: Services Coverage Plan
subtitle: Plano de Implementação de Testes
description: Estratégia e metas de cobertura de testes para a camada de Services.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Services Coverage Plan

# 📋 Plano de Implementação de Testes para Services

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Padrões de Testes Backend](backend-test-patterns.md) - Padrões gerais de testes
> - [Services - Camada de Lógica de Negócio](../backend-patterns/services.md) - Documentação de services
> - [Resumo de Cobertura](services-coverage-summary.md) - Status atual

## 📊 Situação Atual

### Estatísticas de Cobertura

| Service | Status | Cobertura | Prioridade |
|---------|--------|-----------|------------|
| **BusinessService** | ❌ Sem testes | 0% | 🔴 Alta |
| **PatientService** | ❌ Sem testes | 0% | 🔴 Alta |
| **SaleService** | ❌ Sem testes | 0% | 🟡 Média |
| **BusinessRegistrationService** | ❌ Sem testes | 0% | 🔴 Alta |
| **BusinessUnitService** | ❌ Sem testes | 0% | 🟡 Média |
| **ServiceCategoryService** | ❌ Sem testes | 0% | 🔴 Alta |
| **TenantContext** | ✅ Completo | ~100% | ✅ OK |
| **EvolutionService** | ⚠️ Parcial | ~70% | 🟡 Média |
| **AiServiceManager** | ✅ Completo | ~95% | ✅ OK |

**Cobertura Geral Atual:** ~35%  
**Meta de Cobertura:** 90%+ (conforme padrões do projeto)

## 🎯 Estratégia de Implementação

### Fase 1: Services Críticos (Alta Prioridade)

#### 1. BusinessRegistrationService

**Complexidade:** 🔴 Alta (transação complexa, múltiplos models)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Lógica de registro isolada
- ✅ **Integration Tests:** Transação completa com rollback
- ✅ **Feature Tests:** Fluxo completo via controller

**Cenários a Testar:**
```php
// Unit Tests
- test_register_creates_business_successfully()
- test_register_creates_business_unit()
- test_register_creates_user_with_hashed_password()
- test_register_creates_membership_with_admin_role()
- test_register_creates_role_if_not_exists()
- test_register_creates_market_vertical_if_not_exists()
- test_register_rolls_back_on_error()
- test_register_validates_plan_id()
- test_register_uses_slug_from_payload()
- test_register_generates_slug_from_name()

// Integration Tests
- test_register_creates_complete_business_structure()
- test_register_handles_existing_role()
- test_register_handles_existing_market_vertical()
- test_register_rolls_back_all_on_failure()
```

**Arquivo:** `tests/Unit/Services/BusinessRegistrationServiceTest.php`

---

#### 2. ServiceCategoryService

**Complexidade:** 🔴 Alta (upload de arquivo, traduções, queries complexas)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Lógica de criação/atualização com traduções
- ✅ **Unit Tests:** Upload de imagem (mock Storage)
- ✅ **Unit Tests:** Queries com traduções e fallback

**Cenários a Testar:**
```php
// Unit Tests
- test_create_with_translation_saves_name_in_locale()
- test_create_with_translation_falls_back_to_default_locale()
- test_create_handles_image_upload()
- test_create_stores_image_on_s3()
- test_create_sets_image_visibility_to_public()
- test_update_with_translation_updates_name()
- test_update_deletes_old_image_when_new_uploaded()
- test_update_handles_image_upload_error()
- test_get_categories_with_services_returns_translated_names()
- test_get_categories_with_services_includes_service_count()
- test_get_categories_with_services_falls_back_to_default_locale()
- test_handle_image_upload_throws_on_empty_path()
```

**Arquivo:** `tests/Unit/Services/ServiceCategoryServiceTest.php`

**Mocks Necessários:**
- `Storage::fake('s3')` para upload de imagens
- `App::setLocale()` para testes de tradução

---

#### 3. PatientService

**Complexidade:** 🔴 Alta (queries complexas com agregações)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Queries de listagem e métricas
- ✅ **Integration Tests:** Dados reais no banco

**Cenários a Testar:**
```php
// Unit Tests
- test_get_patients_list_returns_patients_with_aggregated_data()
- test_get_patients_list_includes_spent_amount()
- test_get_patients_list_includes_procedimentos_count()
- test_get_patients_list_respects_limit()
- test_get_patients_list_uses_full_name_when_available()
- test_get_patients_list_falls_back_to_name()
- test_get_patients_list_formats_status_correctly()
- test_get_patients_metrics_returns_total_count()
- test_get_patients_metrics_returns_active_count()
- test_get_patients_metrics_calculates_total_spent()
- test_get_patients_metrics_calculates_average_spent()
- test_get_patients_metrics_handles_zero_patients()
```

**Arquivo:** `tests/Unit/Services/PatientServiceTest.php`

**Nota:** Este service usa `DB::table()` diretamente. Considerar refatorar para usar Repository no futuro.

---

### Fase 2: Services de Média Prioridade

#### 4. BusinessService

**Complexidade:** 🟡 Média (merge de arrays)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Lógica de merge de arrays associativos

**Cenários a Testar:**
```php
// Unit Tests
- test_merge_associative_arrays_merges_nested_arrays()
- test_merge_associative_arrays_replaces_sequential_arrays()
- test_merge_associative_arrays_handles_new_keys()
- test_update_with_merge_merges_colors()
- test_update_with_merge_merges_images()
- test_update_with_merge_updates_business_via_repository()
- test_update_with_merge_returns_fresh_business()
- test_update_with_merge_handles_empty_arrays()
- test_update_with_merge_handles_null_values()
```

**Arquivo:** `tests/Unit/Services/BusinessServiceTest.php`

**Mocks Necessários:**
- Mock de `BusinessRepositoryInterface`

---

#### 5. SaleService

**Complexidade:** 🟡 Média (cálculo de totais)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Lógica de recálculo

**Cenários a Testar:**
```php
// Unit Tests
- test_recalculate_totals_sums_sale_items()
- test_recalculate_totals_applies_discount()
- test_recalculate_totals_prevents_negative_final_amount()
- test_recalculate_totals_throws_when_sale_not_found()
- test_recalculate_totals_updates_sale_via_repository()
- test_recalculate_totals_returns_fresh_sale()
- test_recalculate_totals_handles_zero_items()
- test_recalculate_totals_handles_discount_greater_than_total()
```

**Arquivo:** `tests/Unit/Services/SaleServiceTest.php`

**Mocks Necessários:**
- Mock de `SaleRepositoryInterface`
- Factories de `Sale` e `SaleItem`

---

#### 6. BusinessUnitService

**Complexidade:** 🟡 Média (sincronização de horários)

**Tipos de Teste Necessários:**
- ✅ **Unit Tests:** Lógica de sincronização

**Cenários a Testar:**
```php
// Unit Tests
- test_update_with_hours_updates_basic_data()
- test_update_with_hours_syncs_hours_when_provided()
- test_update_with_hours_skips_sync_when_hours_null()
- test_sync_business_unit_hours_creates_new_hours()
- test_sync_business_unit_hours_updates_existing_hours()
- test_sync_business_unit_hours_deletes_removed_hours()
- test_sync_business_unit_hours_only_processes_valid_hours()
- test_sync_business_unit_hours_handles_closed_days()
- test_sync_business_unit_hours_skips_invalid_times()
- test_update_with_hours_returns_fresh_unit_with_hours()
```

**Arquivo:** `tests/Unit/Services/BusinessUnitServiceTest.php`

**Mocks Necessários:**
- Mock de `BusinessUnitRepositoryInterface`
- Factories de `BusinessUnit` e `BusinessUnitHour`

---

### Fase 3: Completar Cobertura Parcial

#### 7. EvolutionService

**Complexidade:** 🟡 Média (já tem testes, completar edge cases)

**Testes Adicionais Necessários:**
```php
// Unit Tests (adicionar)
- test_send_text_handles_http_errors()
- test_send_text_retries_on_failure()
- test_send_media_handles_http_errors()
- test_send_media_retries_on_failure()
- test_client_includes_idempotency_header_when_provided()
- test_client_uses_custom_timeout()
- test_resolve_token_handles_malformed_credentials()
- test_resolve_token_handles_missing_credentials_field()
```

**Arquivo:** `tests/Unit/Services/EvolutionServiceTest.php` (adicionar testes)

---

## 📋 Checklist de Implementação

### Para Cada Service:

- [ ] Criar arquivo de teste em `tests/Unit/Services/`
- [ ] Usar `RefreshDatabase` quando necessário
- [ ] Criar mocks de dependências (Repositories, Storage, etc.)
- [ ] Testar happy paths
- [ ] Testar failure paths
- [ ] Testar edge cases
- [ ] Testar validações de negócio
- [ ] Alcançar 90%+ de cobertura
- [ ] Executar testes e verificar passagem
- [ ] Documentar casos especiais

### Padrões a Seguir:

1. **Estrutura de Teste:**
```php
<?php

namespace Tests\Unit\Services;

use App\Services\BusinessService;
use App\Repositories\Contracts\BusinessRepositoryInterface;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Mockery;

class BusinessServiceTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Setup comum
    }

    public function test_method_name_describes_behavior(): void
    {
        // Arrange
        $repository = Mockery::mock(BusinessRepositoryInterface::class);
        $service = new BusinessService($repository);
        
        // Act
        $result = $service->method();
        
        // Assert
        $this->assertExpected($result);
    }
}
```

2. **Mock de Repositories:**
```php
$repository = Mockery::mock(BusinessRepositoryInterface::class);
$repository->shouldReceive('update')
    ->once()
    ->with($id, $data)
    ->andReturn(true);
```

3. **Mock de Storage:**
```php
Storage::fake('s3');
// ... código que usa Storage
Storage::disk('s3')->assertExists($path);
```

4. **Testes de Transação:**
```php
DB::beginTransaction();
try {
    $result = $service->register($data);
    DB::rollBack();
    // Verificar que nada foi persistido
} catch (\Exception $e) {
    DB::rollBack();
    $this->assertInstanceOf(ExpectedException::class, $e);
}
```

## 🎯 Priorização

### Ordem Recomendada de Implementação:

1. **BusinessRegistrationService** (🔴 Crítico - transação complexa)
2. **ServiceCategoryService** (🔴 Crítico - upload e traduções)
3. **PatientService** (🔴 Crítico - queries complexas)
4. **BusinessService** (🟡 Importante - merge de arrays)
5. **SaleService** (🟡 Importante - cálculos)
6. **BusinessUnitService** (🟡 Importante - sincronização)
7. **EvolutionService** (🟡 Completar - edge cases)

## 📊 Métricas de Sucesso

### Meta Final:
- ✅ **90%+ de cobertura** em todos os services
- ✅ **100% de cobertura** em lógica crítica (transações, validações)
- ✅ **Todos os edge cases** cobertos
- ✅ **Todos os failure paths** testados

### Validação:
```bash
# Executar testes de services
php artisan test tests/Unit/Services/

# Verificar cobertura
php artisan test --coverage --filter=Service

# Verificar cobertura mínima
php artisan test --coverage --min=90
```

## 🔗 Referências

- **Padrões de Teste:** [docs/padroes-testes/backend.md](backend.md)
- **Documentação de Services:** [docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md](../backend-patterns/services.md)
- **Exemplos de Testes:** 
  - `tests/Unit/Services/TenantContextTest.php`
  - `tests/Unit/Services/EvolutionServiceTest.php`
  - `tests/Unit/Services/Ai/GeminiProviderTest.php`

---

## ✅ Status de Implementação

### Services com Testes Completos:

| Service | Testes | Status | Cobertura |
|---------|--------|--------|-----------|
| **BusinessService** | 9 testes | ✅ Completo | ~95% |
| **SaleService** | 8 testes | ✅ Completo | ~95% |
| **BusinessUnitService** | 13 testes | ✅ Completo | ~95% |
| **PatientService** | 12 testes | ✅ Completo | ~90% |
| **ServiceCategoryService** | 17 testes | ✅ Completo | ~95% |
| **BusinessRegistrationService** | 14 testes | ✅ Completo | ~95% |
| **EvolutionService** | 16 testes | ✅ Completo | ~90% |
| **EvolutionApi** | 9 testes | ✅ Completo | ~95% |
| **AiService** | 7 testes | ✅ Completo | ~95% |
| **TenantContext** | 8 testes | ✅ Completo | ~100% |
| **AiServiceManager** | 3 testes (Feature) | ✅ Completo | ~80% |
| **Ai Providers** | 16 testes | ✅ Completo | ~95% |

**Total:** 126 testes implementados  
**Cobertura Geral:** ~90%+ (meta atingida)

### Arquivos Criados:

- `tests/Unit/Services/BusinessServiceTest.php`
- `tests/Unit/Services/SaleServiceTest.php`
- `tests/Unit/Services/BusinessUnitServiceTest.php`
- `tests/Unit/Services/PatientServiceTest.php`
- `tests/Unit/Services/ServiceCategoryServiceTest.php`
- `tests/Unit/Services/BusinessRegistrationServiceTest.php`
- `tests/Unit/Services/EvolutionServiceTest.php` (atualizado)
- `tests/Unit/Services/Integrations/EvolutionApiTest.php` (novo)
- `tests/Unit/Services/Ai/AiServiceTest.php` (novo)

**Última atualização:** 2025-12-24  
**Status:** ✅ Implementação Completa

