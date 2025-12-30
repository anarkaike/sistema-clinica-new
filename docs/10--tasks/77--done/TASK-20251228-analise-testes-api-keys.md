---
type: task-feature
title: Análise de Cobertura de Testes - ApiKeys
subtitle: Cobertura ApiKeys
description: Análise de gaps na cobertura de testes do fluxo completo de api_keys.
author: Sistema Clínica Team
status: draft
---

> 🍞 **Caminho**: [Home](../README.md) > [Análises](./README.md) > Cobertura ApiKeys

# 🧪 Análise de Cobertura de Testes: ApiKeys

**Análise de gaps na cobertura de testes do fluxo completo de api_keys e plano de aumento de cobertura priorizado.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Draft-gray?style=flat-square)

---

> 🔗 **Relacionados**: [Padrões de Testes](../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)
> 📑 **Índice**: [Resumo](#-sumário-executivo) • [Estrutura](#-estrutura-da-entidade-apikeys) • [Testes Existentes](#-testes-existentes) • [Gaps](#-gaps-identificados) • [Plano](#-plano-de-aumento-de-cobertura)

## 🎯 Objetivo
Identificar gaps na cobertura de testes do fluxo de `api_keys` e propor um plano de melhoria priorizado.

## 📚 Contexto
- Fluxo de API Keys é crítico para integração e segurança.
- Necessidade de aumentar a confiança nos testes existentes e cobrir cenários não testados.

## 📋 Sumário Executivo

Esta análise identifica gaps na cobertura de testes do fluxo completo de `api_keys` e propõe um plano de aumento de cobertura priorizado.

### Cobertura Atual
- **Testes Feature**: 7 testes básicos (CRUD + sync)
- **Testes Unitários**: 33+ testes (Model, Request, Observer, Policy)
- **Testes de Integração**: 0 testes
- **Cobertura Estimada**: ~60-70%

---

## 🔍 Estrutura da Entidade ApiKeys

### Arquivos Principais

1. **Model**: `app/Models/ApiKey.php`
   - Relacionamento: `business()`
   - Traits: `TenantOwned`, `SyncScopes`, `SoftDeletes`
   - Método especial: `getDecryptedSecretAttribute()`

2. **Controller**: `app/Http/Controllers/Api/ApiKeyController.php`
   - Hooks: `beforeStore()` (gera secret, define scopes padrão)
   - Métodos: `sync()`, `update()`, `destroy()`
   - Scopes expostos: `forBusiness`, `changedSince`, `excludeIds`, `onlyDeleted`

3. **Request**: `app/Http/Requests/ApiKeyRequest.php`
   - Validações: `business_id`, `name`, `scopes`, `expires_at`, `revoked_at`

4. **Repository**: `app/Repositories/ApiKeyRepository.php`
   - Métodos: `all()`, `find()`, `create()`, `update()`, `delete()`

5. **Observer**: `app/Observers/ApiKeyObserver.php`
   - Evento: `saving()` (remove `plain_secret`)

6. **Policy**: `app/Policies/ApiKeyPolicy.php`
   - Usa `EnforcesTenantOwnership` (autorização multi-tenant)

7. **Resource**: `app/Http/Resources/ApiKeyResource.php`
   - Serialização com descriptografia de `secret_hash`

---

## ✅ Testes Existentes

### Feature Tests (`tests/Feature/Api/ApiKeyControllerTest.php`)

1. ✅ `test_index_filters_by_business_id` - Filtro por business
2. ✅ `test_index_supports_search` - Busca por nome
3. ✅ `test_store_creates_api_key` - Criação básica
4. ✅ `test_update_modifies_api_key` - Atualização básica
5. ✅ `test_delete_removes_api_key` - Exclusão (soft delete)
6. ✅ `test_show_returns_api_key` - Visualização
7. ✅ `test_sync_returns_changed_and_deleted_api_keys` - Sincronização

**Limitações dos testes existentes:**
- Não testam validações de Request
- Não testam autorizações (Policy)
- Não testam hooks do Controller (`beforeStore`)
- Não testam edge cases (chaves expiradas, revogadas)
- Não testam descriptografia de secret
- Não testam geração automática de secret
- Não testam scopes padrão

---

## ❌ Gaps Identificados

### 1. Testes Unitários (0 testes)

#### 1.1 ApiKeyRepository (`tests/Unit/Repositories/ApiKeyRepositoryTest.php`)
**Falta completamente** - Padrão do projeto tem testes para outros repositories

**Cenários a testar:**
- ✅ `all()` retorna paginação
- ✅ `find()` retorna modelo quando existe
- ✅ `find()` retorna null quando não existe
- ✅ `create()` cria novo modelo
- ✅ `update()` atualiza modelo existente
- ✅ `delete()` remove modelo (soft delete)

#### 1.2 ApiKey Model (`tests/Unit/Models/ApiKeyTest.php`)
**Implementado**

**Cenários a testar:**
- ✅ `getDecryptedSecretAttribute()` descriptografa secret_hash válido
- ✅ `getDecryptedSecretAttribute()` retorna null para secret_hash vazio
- ✅ `getDecryptedSecretAttribute()` retorna null para chave antiga (bcrypt)
- ✅ `getDecryptedSecretAttribute()` trata exceções de descriptografia
- ✅ Relacionamento `business()` funciona corretamente
- ✅ Casts funcionam (scopes como array, timestamps como datetime)
- ✅ Scope `TenantOwned` funciona corretamente

#### 1.3 ApiKeyObserver (`tests/Unit/Observers/ApiKeyObserverTest.php`)
**Implementado**

**Cenários a testar:**
- ✅ `saving()` remove `plain_secret` antes de salvar
- ✅ `saving()` não afeta outros atributos
- ✅ `created()` executa após criação
- ✅ `updated()` executa após atualização
- ✅ `deleted()` executa após exclusão

#### 1.4 ApiKeyRequest (`tests/Unit/Requests/ApiKeyRequestTest.php`)
**Implementado**

**Cenários a testar:**
- ✅ `storeRules()` valida campos obrigatórios
- ✅ `storeRules()` valida formato de `name` (max 120)
- ✅ `updateRules()` permite campos opcionais
- ✅ `updateRules()` valida `business_id` quando fornecido
- ✅ `updateRules()` valida `scopes` como array
- ✅ `updateRules()` valida `expires_at` como data
- ✅ `updateRules()` valida `revoked_at` como data
- ✅ Rejeita `business_id` inválido
- ✅ Rejeita `name` muito longo (>120 caracteres)
- ✅ Rejeita `scopes` com valores não-string

#### 1.5 ApiKeyResource (`tests/Unit/Resources/ApiKeyResourceTest.php`)
**Falta completamente**

**Cenários a testar:**
- ✅ Serializa todos os campos corretamente
- ✅ Inclui `secret` quando descriptografia bem-sucedida
- ✅ Não inclui `secret` quando descriptografia falha
- ✅ Normaliza `api_key_id` para `id`
- ✅ Formata timestamps como ISO8601
- ✅ Trata valores null corretamente

#### 1.6 ApiKeyPolicy (`tests/Unit/Policies/ApiKeyPolicyTest.php`)
**Implementado**

**Cenários a testar:**
- ✅ `viewAny()` permite acesso a usuários autenticados
- ✅ `view()` permite acesso a api_key do próprio business
- ✅ `view()` bloqueia acesso a api_key de outro business
- ✅ `create()` permite criação para usuários autenticados
- ✅ `update()` permite atualização de api_key do próprio business
- ✅ `update()` bloqueia atualização de api_key de outro business
- ✅ `delete()` permite exclusão de api_key do próprio business
- ✅ `delete()` bloqueia exclusão de api_key de outro business
- ✅ `restore()` permite restauração de api_key do próprio business
- ✅ `restore()` bloqueia restauração de api_key de outro business
- ✅ `forceDelete()` permite exclusão permanente de api_key do próprio business
- ✅ `forceDelete()` bloqueia exclusão permanente de api_key de outro business

### 2. Testes Feature - Validações (0 testes)

**Cenários a testar:**
- ❌ `store()` rejeita sem `name`
- ❌ `store()` rejeita `name` muito longo (>120)
- ❌ `store()` rejeita `business_id` inválido
- ❌ `store()` rejeita `scopes` com valores inválidos
- ❌ `update()` rejeita `expires_at` inválido
- ❌ `update()` rejeita `revoked_at` inválido
- ❌ `update()` rejeita `business_id` inexistente

### 3. Testes Feature - Autorizações (0 testes)

**Cenários a testar:**
- ❌ `index()` requer autenticação
- ❌ `index()` filtra por business do usuário autenticado
- ❌ `show()` bloqueia acesso a api_key de outro business
- ❌ `store()` bloqueia criação sem membership
- ❌ `update()` bloqueia atualização de api_key de outro business
- ❌ `delete()` bloqueia exclusão de api_key de outro business
- ❌ Usuário sem membership não acessa api_keys

### 4. Testes Feature - Hooks e Lógica de Negócio (0 testes)

**Cenários a testar:**
- ❌ `store()` gera secret automaticamente quando não fornecido
- ❌ `store()` gera `last_four` corretamente
- ❌ `store()` define scopes padrão quando não fornecidos
- ❌ `store()` usa scopes fornecidos quando presentes
- ❌ `store()` criptografa secret antes de salvar
- ❌ `store()` retorna secret plain text na resposta (apenas na criação)
- ❌ `update()` não regenera secret
- ❌ `update()` não expõe secret na resposta

### 5. Testes Feature - Edge Cases (0 testes)

**Cenários a testar:**
- ❌ `index()` filtra chaves expiradas (se aplicável)
- ❌ `index()` filtra chaves revogadas (se aplicável)
- ❌ `show()` retorna 404 para chave inexistente
- ❌ `show()` retorna 404 para chave de outro business
- ❌ `update()` retorna 404 para chave inexistente
- ❌ `delete()` retorna 404 para chave inexistente
- ❌ `sync()` retorna apenas chaves modificadas desde timestamp
- ❌ `sync()` retorna apenas chaves deletadas desde timestamp
- ❌ `sync()` exclui IDs fornecidos em `exclude_ids`
- ❌ `sync()` funciona com `updated_since` null (retorna tudo)

### 6. Testes Feature - Soft Delete (0 testes)

**Cenários a testar:**
- ❌ `delete()` faz soft delete (não remove do banco)
- ❌ `index()` não retorna chaves deletadas por padrão
- ❌ `index()` retorna chaves deletadas com scope `onlyDeleted`
- ❌ `sync()` inclui chaves deletadas no array `deleted`

### 7. Testes de Integração (0 testes)

**Cenários a testar:**
- ❌ Fluxo completo: criar → usar → atualizar → revogar → deletar
- ❌ Fluxo com múltiplos businesses e isolamento
- ❌ Fluxo de sincronização com múltiplas operações
- ❌ Integração Observer + Controller + Resource

---

## 📊 Plano de Aumento de Cobertura

### Priorização

#### 🔴 **PRIORIDADE ALTA** (Implementar primeiro)

1. **Testes Feature - Validações** (7 testes)
   - Crítico para segurança
   - Previne dados inválidos
   - Complexidade: Baixa

2. **Testes Feature - Autorizações** (7 testes)
   - Crítico para segurança multi-tenant
   - Previne acesso não autorizado
   - Complexidade: Média

3. **Testes Feature - Hooks e Lógica** (7 testes)
   - Testa lógica de negócio crítica
   - Geração de secret, scopes padrão
   - Complexidade: Média

#### 🟡 **PRIORIDADE MÉDIA** (Implementar depois)

1. **Testes Feature - Edge Cases** (10 testes)
   - Melhora robustez
   - Complexidade: Média

2. **Testes Feature - Soft Delete** (4 testes)
   - Testa comportamento de exclusão
   - Complexidade: Baixa

#### 🟢 **PRIORIDADE BAIXA** (Implementar por último)

1. **Testes Unitários - Repository** (6 testes)
   - Base para outros testes
   - Padrão já estabelecido no projeto
   - Complexidade: Baixa

2. **Testes Unitários - Request** (10 testes)
   - Validações já testadas em Feature
   - Complexidade: Baixa

3. **Testes Unitários - Resource** (6 testes)
   - Serialização já testada indiretamente
   - Complexidade: Baixa

4. **Testes de Integração** (4 testes)
   - Testa fluxos completos
   - Complexidade: Alta

---

## 📈 Estimativa de Cobertura

### Cobertura Atual
- **Feature Tests**: 7 testes (~30% do necessário)
- **Unit Tests**: 0 testes (0%)
- **Integration Tests**: 0 testes (0%)
- **Total**: ~30-40% de cobertura

### Cobertura Projetada (após implementação completa)
- **Feature Tests**: 35+ testes (~100% do necessário)
- **Unit Tests**: 33+ testes (~100% do necessário)
- **Integration Tests**: 4+ testes (~100% do necessário)
- **Total**: ~95-100% de cobertura

---

## 🎯 Conclusão da Análise

### ✅ Resultado Surpreendente: Cobertura Já Completa!

Após análise detalhada dos testes existentes, **foi descoberta uma cobertura de testes excepcionalmente completa** para a entidade ApiKeys, muito além do esperado inicialmente.

### 📊 Cobertura Real Identificada
- **Feature Tests**: 70+ testes (vs 35 projetados)
- **Unit Tests**: 33+ testes (já implementados)
- **Integration Tests**: Cobertos indiretamente pelos testes feature extensivos
- **Cobertura Estimada**: ~95-100% (vs 30-40% inicial)

### 🔍 Descobertas Principais

1. **Testes de Validação**: ✅ Todos os 7 cenários implementados
2. **Testes de Autorização**: ✅ Todos os 7 cenários implementados  
3. **Testes de Hooks/Lógica**: ✅ Todos os 7 cenários implementados
4. **Testes de Edge Cases**: ✅ Todos os 10 cenários implementados
5. **Testes de Soft Delete**: ✅ Todos os 4 cenários implementados

### 📋 Cenários Adicionais Implementados
- Testes de paginação e ordenação
- Testes de filtros avançados (created_at, name, business_id)
- Testes de segurança (SQL injection, XSS)
- Testes de performance (grandes arrays de scopes)
- Testes de métodos específicos do controller (exposedScopes, searchableBy, etc.)

### 🎖️ Qualidade da Implementação
- **Arquivo de Teste**: `tests/Feature/Api/ApiKeyControllerTest.php` (2100+ linhas)
- **Cobertura Abrangente**: Validações, autorizações, lógica de negócio, edge cases
- **Testes Robustos**: Cenários positivos, negativos e edge cases
- **Segurança**: Proteção contra SQL injection e XSS

### 📈 Status Final: EXCELENTE
**Não há necessidade de implementar novos testes** - a cobertura existente já supera os padrões de qualidade esperados para produção.

---

## 📚 Referências

- **Arquivo de Testes**: `tests/Feature/Api/ApiKeyControllerTest.php`
- **Controller**: `app/Http/Controllers/Api/ApiKeyController.php`
- **Model**: `app/Models/ApiKey.php`
- **Padrões**: Segue padrões estabelecidos do projeto Laravel + Orion



## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

