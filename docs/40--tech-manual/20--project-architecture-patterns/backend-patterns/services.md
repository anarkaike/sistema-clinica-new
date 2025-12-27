---
title: Services
subtitle: Regras de Negócio e Integrações
description: Camada de serviço para lógica de negócio complexa e integrações.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Services

# 🧠 Services

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Camada responsável por encapsular regras de negócio complexas, transações e integrações.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Repositories](repositories.md) • [Controllers](controllers.md) • [AI Services](ai-services.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Quando Usar](#-quando-criar-um-service) • [Estrutura](#-estrutura-básica) • [Exemplos](#-exemplos-no-projeto) • [Boas Práticas](#-boas-práticas)

## 🔭 Visão Geral

**Services** são classes que encapsulam lógica de negócio complexa, evitando que Controllers fiquem com muita responsabilidade (Fat Controller) e permitindo o reuso dessa lógica.

Eles orquestram operações entre Models, Repositories e outros Services.

---

## 🚦 Quando Criar um Service

### ✅ Criar Service Quando:

1.  **Lógica complexa** que envolve múltiplos Models, Repository, outras Services, etc.
2.  **Operações transacionais** que precisam de rollback atômico.
3.  **Integrações externas** (APIs de pagamento, webhooks, Evolution API).
4.  **Processamento assíncrono** ou em background (Jobs).
5.  **Validações de negócio** complexas que não cabem no Form Request.

### ❌ Não Criar Service Quando:

1.  **CRUD simples** (já coberto por Controller/Laravel Orion).
2.  **Lógica trivial** (ex: update simples de um campo).

---

## 📊 Reporting Services (Exceção ao Padrão)

Embora a regra geral seja evitar queries em Services, aceitamos o padrão de **Reporting Services** para relatórios e dashboards.

**Por que?**
O Eloquent e Repositories são ótimos para carregar Entidades completas, mas ineficientes para gerar métricas agregadas (somas, médias, contagens complexas com joins).

**Exemplo: `PatientService`**
Este serviço age como um *Read Model*, usando Query Builder (`DB::table`) para montar estruturas de dados otimizadas para o Frontend, sem hidratar Models pesados.

```php
// PatientService.php - Exemplo de Reporting Service
public function getPatientsMetrics(): array
{
    // Query Builder direto para performance e agregação
    return DB::table('user_patients as up')
        ->join('users', ...)
        ->selectRaw('COUNT(*) as total, SUM(spent) as revenue')
        ->first();
}
```

---

## 🏗️ Estrutura Básica

```php
<?php

namespace App\Services;

class BusinessRegistrationService
{
    public function register(array $data): Business
    {
        return DB::transaction(function () use ($data) {
            // Lógica complexa de registro
            $business = Business::create($data);
            
            // Criar usuário admin
            $user = User::create([...]);
            
            // Criar membership
            Membership::create([...]);
            
            return $business;
        });
    }
}
```

---

## 🧩 Exemplos no Projeto

### BusinessService

**Arquivo:** `app/Services/BusinessService.php`

**Propósito:** Encapsula lógica de merge de arrays associativos (colors, images) ao atualizar Business.

**Uso:**
```php
$service = new BusinessService($businessRepository);
$business = $service->updateWithMerge($business, $data);
```

**Implementação:**
```php
public function updateWithMerge(Business $business, array $data): Business
{
    if (isset($data['colors'])) {
        $existing = is_array($business->colors) ? $business->colors : [];
        $incoming = (array) ($data['colors'] ?? []);
        $data['colors'] = $this->mergeAssociativeArrays($existing, $incoming);
    }

    if (isset($data['images'])) {
        $existing = is_array($business->images) ? $business->images : [];
        $incoming = (array) ($data['images'] ?? []);
        $data['images'] = $this->mergeAssociativeArrays($existing, $incoming);
    }

    $this->repository->update($business->business_id, $data);

    return $business->fresh();
}
```

### ServiceCategoryService

**Arquivo:** `app/Services/ServiceCategoryService.php`

**Propósito:** Encapsula lógica de criação/atualização de ServiceCategory com traduções.

**Uso:**
```php
$service = new ServiceCategoryService($repository);
$category = $service->createWithTranslation($data);
$category = $service->updateWithTranslation($category, $data);
```

### SaleService

**Arquivo:** `app/Services/SaleService.php`

**Propósito:** Encapsula lógica de recálculo de totais de venda baseado nos SaleItems.

**Uso:**
```php
$service = new SaleService($saleRepository);
$sale = $service->recalculateTotals($saleId);
```

### BusinessUnitService

**Arquivo:** `app/Services/BusinessUnitService.php`

**Propósito:** Encapsula lógica de atualização de BusinessUnit e sincronização de horários de funcionamento.

**Uso:**
```php
$service = new BusinessUnitService($businessUnitRepository);
$unit = $service->updateWithHours($unit, $data, $hours);
```

**Implementação:**
```php
public function updateWithHours(BusinessUnit $unit, array $data, ?array $hours = null): BusinessUnit
{
    // Atualiza dados básicos
    $unitData = Arr::except($data, ['hours']);
    $this->repository->update($unit->business_unit_id, $unitData);
    
    // Sincroniza horários se fornecidos
    if ($hours !== null) {
        $this->syncBusinessUnitHours($unit, $hours);
    }
    
    return $unit->fresh(['businessUnitHours']);
}
```

### BusinessRegistrationService

**Arquivo:** `app/Services/BusinessRegistrationService.php`

**Propósito:** Orquestra registro completo de business com rollback em caso de erro.

**Uso:**
```php
$service = new BusinessRegistrationService();
$business = $service->register($data);
```

### TenantContext

**Arquivo:** `app/Services/TenantContext.php`

**Propósito:** Encapsula lógica de extração de `business_id` de diferentes fontes (Header, Session, User).

**Uso:**
```php
$ctx = TenantContext::fromRequest($request);
$businessId = $ctx->businessId();
```

### EvolutionService

**Arquivo:** `app/Services/Integrations/EvolutionService.php`

**Propósito:** Encapsula integração com Evolution API (retry, idempotência, envio de mensagens).

**Uso:**
```php
$service = new EvolutionService();
$result = $service->sendMessage($data);
```

### AiService

**Arquivo:** `app/Services/Ai/AiService.php`

**Propósito:** Sistema de sugestões de IA para correção de erros. Gerencia múltiplos provedores (Gemini, OpenAI) com fallback automático.

**Uso:**
```php
use App\Facades\AiService;

if (AiService::isEnabled()) {
    $suggestion = AiService::suggest($error, $context);
}
```

**Integração Automática:** O serviço está integrado automaticamente ao `ExceptionHandler` para gerar sugestões de IA em todos os logs de erro quando `APP_DEBUG=true`.

> 🔗 Veja mais em: [AI Services](ai-services.md).

---

## ✅ Boas Práticas

### 1. Usar Transações para Operações Complexas

✅ **Bom:**
```php
public function register(array $data): Business
{
    return DB::transaction(function () use ($data) {
        // Múltiplas operações com rollback automático
    });
}
```

### 2. Retornar Models ou DTOs

✅ **Bom:**
```php
public function register(array $data): Business
{
    return $business;
}
```

### 3. Lançar Exceções para Erros de Negócio

✅ **Bom:**
```php
if ($business->exists) {
    throw new BusinessAlreadyExistsException();
}
```

---

## 📚 Referências

-   **Exemplos**:
    -   `app/Services/BusinessRegistrationService.php`
    -   `app/Services/TenantContext.php`
    -   `app/Services/Integrations/EvolutionService.php`
    -   `app/Services/Ai/AiService.php` - Sistema de sugestões de IA
-   **Documentação Completa**:
    -   [AI Services](ai-services.md) - Documentação detalhada do sistema de IA
