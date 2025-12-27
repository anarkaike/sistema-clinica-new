---
title: O Que Falta
subtitle: Lacunas e Pendências
description: Levantamento de lacunas, problemas e pendências técnicas.
last_updated: 2025-12-27
author: Sistema Clínica Team
status: draft
---

> 🏠 [Docs](../README.md) > [Analyses WIP](./README.md) > O Que Falta

# 🚧 O Que Falta Fazer (Além de Executar Testes)

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

## 🔴 Problemas Identificados

### 1. **Repositories Injetados Mas Não Utilizados**

**Problema:** `ServiceController` e `UserController` injetam os Repositories mas **não os utilizam**.

**Evidência:**
- `ServiceController` injeta `ServiceRepositoryInterface` mas não usa em nenhum método
- `UserController` injeta `UserRepositoryInterface` mas não usa em nenhum método
- Os métodos ainda dependem do Orion que usa `Model::query()` diretamente

**Impacto:**
- Repositories criados mas não aproveitados
- Código preparado mas não implementado

**Solução:**
- Opção A: Remover injeção se não vamos usar agora (deixar para refatoração futura)
- Opção B: Implementar uso dos Repositories onde possível (mas Orion limita isso)

---

### 2. **SyncableController Ainda Usa Model::query() Diretamente**

**Problema:** O trait `SyncableController` ainda usa `Model::query()` diretamente em vez de usar Repositories.

**Localização:** `app/Http/Controllers/Concerns/SyncableController.php`

**Código atual:**
```php
protected function performSync(string $modelClass, int $businessId, $since, array $excludeIds, array $deletedSelect, ?string $resourceClass = null)
{
    $changedQuery = $modelClass::query()  // ❌ Usa Model diretamente
        ->forBusiness($businessId)
        ->changedSince($since)
        ->excludeIds($excludeIds);
    // ...
}
```

**Solução:**
- Refatorar para receber Repository via injeção ou método
- Ou criar um SyncService que usa Repositories

---

### 3. **ServiceCategoryService e PatientService Usam DB::table()**

**Problema:** Os Services criados ainda usam `DB::table()` diretamente em vez de usar Repositories.

**Evidência:**
- `ServiceCategoryService::getCategoriesWithServices()` usa `DB::table()` para queries complexas
- `PatientService::getPatientsList()` e `getPatientsMetrics()` usam `DB::table()`

**Impacto:**
- Não aproveitamos completamente a camada de Repository
- Queries complexas ainda bypassam o Eloquent

**Solução:**
- Criar métodos específicos nos Repositories para essas queries complexas
- Ou aceitar que queries muito complexas podem usar DB::table() (mas documentar)

---

### 4. **Falta de Métodos nos Repositories para Operações Específicas**

**Problema:** Os Repositories não têm métodos para operações específicas que os Services precisam.

**Exemplos:**
- `ServiceRepository` não tem método para buscar com traduções
- `UserPatientRepository` não tem métodos para métricas agregadas
- `ServiceCategoryRepository` não tem métodos para buscar com contagem de serviços

**Solução:**
- Adicionar métodos específicos aos Repositories conforme necessário
- Ou criar Query Objects para queries muito complexas

---

### 5. **Falta de Testes Unitários para Services**

**Problema:** Criamos Services mas não criamos testes unitários para eles.

**Falta:**
- `ServiceCategoryServiceTest`
- `PatientServiceTest`

**Solução:**
- Criar testes unitários para validar lógica de negócio dos Services

---

### 6. **Falta de Testes Unitários para Repositories**

**Problema:** Expandimos Repositories mas não criamos testes unitários para validar os novos métodos.

**Falta:**
- Testes para métodos `forBusiness()`, `search()`, `changedSince()`, etc.
- Testes para encadeamento de métodos

**Solução:**
- Criar testes unitários para Repositories

---

### 7. **Inconsistência: Alguns Controllers Usam Repository, Outros Não**

**Problema:** Não há padrão consistente - alguns Controllers usam Repository, outros não.

**Status:**
- ✅ `ServiceCategoryController` - usa Repository (parcialmente)
- ✅ `ServiceCategoriesController` - usa Service (completo)
- ✅ `PatientsController` - usa Service (completo)
- ⚠️ `ServiceController` - injeta Repository mas não usa
- ⚠️ `UserController` - injeta Repository mas não usa
- ❌ Outros Controllers - não usam Repository

**Solução:**
- Decidir padrão: todos usam Repository ou apenas alguns?
- Documentar decisão arquitetural

---

### 8. **Falta de Documentação de Uso**

**Problema:** Não há documentação de como usar os novos Repositories e Services.

**Falta:**
- Exemplos de uso dos Repositories
- Exemplos de uso dos Services
- Guia de quando usar Repository vs Service vs Controller direto

**Solução:**
- Criar documentação com exemplos práticos

---

## 🟡 Melhorias Opcionais (Não Críticas)

### 9. **Refatorar Outros Controllers**

**Oportunidade:** Há outros Controllers que poderiam se beneficiar de Repositories/Services.

**Exemplos:**
- `BusinessUnitController`
- `RoleController`
- `AppointmentController`
- etc.

**Prioridade:** Baixa (não crítico)

---

### 10. **Criar SyncService**

**Oportunidade:** Extrair lógica de sincronização do trait para um Service.

**Benefício:**
- Melhor testabilidade
- Reutilização
- Separação de responsabilidades

**Prioridade:** Média

---

### 11. **Criar Query Objects para Queries Complexas**

**Oportunidade:** Criar Query Objects para queries muito complexas (ex: ServiceCategoryService).

**Benefício:**
- Melhor organização
- Reutilização
- Testabilidade

**Prioridade:** Baixa

---

## ✅ Checklist do Que Foi Feito

- [x] Expandir interfaces dos Repositories
- [x] Implementar métodos nos Repositories
- [x] Criar ServiceCategoryService
- [x] Criar PatientService
- [x] Refatorar ServiceCategoriesController
- [x] Refatorar PatientsController
- [x] Injetar Repositories nos Controllers principais
- [x] Criar testes de integração (Feature tests)

---

## 📋 Checklist do Que Falta (Priorizado)

### Alta Prioridade (Fazer Agora)

- [ ] **Decidir se vamos usar Repositories nos Controllers Orion ou não**
  - Se sim: implementar uso
  - Se não: remover injeção desnecessária

- [ ] **Refatorar SyncableController para usar Repositories**
  - Criar SyncService ou refatorar trait

- [ ] **Criar testes unitários para Services**
  - ServiceCategoryServiceTest
  - PatientServiceTest

- [ ] **Executar testes e corrigir problemas**

### Média Prioridade (Fazer Depois)

- [ ] **Mover queries DB::table() dos Services para Repositories**
  - Criar métodos específicos nos Repositories

- [ ] **Criar testes unitários para Repositories**
  - Testar métodos novos (forBusiness, search, etc.)

- [ ] **Criar SyncService**
  - Extrair lógica do SyncableController

- [ ] **Documentar padrão arquitetural**
  - Quando usar Repository vs Service vs Controller direto

### Baixa Prioridade (Melhorias Futuras)

- [ ] **Refatorar outros Controllers**
- [ ] **Criar Query Objects**
- [ ] **Adicionar Cache nos Repositories**
- [ ] **Criar DTOs para operações complexas**

---

## 🎯 Recomendação Imediata

**Antes de executar os testes, fazer:**

1. **Decidir sobre uso de Repositories em Controllers Orion**
   - Se não vamos usar agora, remover injeção desnecessária
   - Se vamos usar, implementar uso real

2. **Refatorar SyncableController**
   - Criar SyncService que usa Repositories
   - Ou aceitar que sync usa Model diretamente (documentar)

3. **Criar testes unitários básicos para Services**
   - Garantir que lógica de negócio está correta

4. **Executar testes**
   - Verificar se tudo funciona
   - Corrigir problemas encontrados

---

## 📝 Resumo Executivo

**Status Atual:**
- ✅ Estrutura básica criada (Repositories expandidos, Services criados)
- ✅ Controllers principais refatorados (ServiceCategories, Patients)
- ⚠️ Repositories injetados mas não utilizados em alguns Controllers
- ⚠️ SyncableController ainda usa Model diretamente
- ⚠️ Services ainda usam DB::table() em vez de Repositories
- ❌ Faltam testes unitários

**Próximos Passos Críticos:**
1. Decidir padrão arquitetural (usar Repository ou não em Controllers Orion)
2. Refatorar SyncableController
3. Criar testes unitários
4. Executar testes e corrigir

**Tempo Estimado:**
- Alta prioridade: 2-4 horas
- Média prioridade: 4-6 horas
- Baixa prioridade: 8+ horas
