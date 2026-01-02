---
type: task-feature
title: Task 20251228 - Mapeamento Completo de Testes PHPUnit
subtitle: Análise e correção sistemática da suíte de testes
description: Mapear todos os testes PHPUnit, identificar status e corrigir falhas sistematicamente
author: AI-JIRAYA
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228

# ✅ Task: 20251228 - Mapeamento Completo de Testes PHPUnit

**Última execução dos testes: 2025-12-28 07:30:00**

**Mapear sistematicamente todos os testes PHPUnit do projeto, identificando status de execução (passando/falhando/saltando), analisar causas de falhas e corrigir um por um.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-JIRAYA

> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Cobertura Testes](../77--done/TASK-20251228-analise-testes-service-categories.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📊 **Inventário Inicial dos Testes**

### 📈 **Estatísticas Gerais**
- **Total de arquivos identificados**: 217 arquivos PHPUnit
- **Feature Tests**: ~120+ arquivos
- **Unit Tests**: ~70+ arquivos  
- **Integration Tests**: ~5 arquivos
- **Status atual**: Mapeamento em andamento - **Problema sistemático identificado**

### 📋 **Mapeamento por Categoria**

#### Feature Tests (Testes de Funcionalidade)
Status: 🔄 **Mapeamento em andamento - Problema sistemático de configuração identificado**

**Testes Mapeados:**
- ✅ `ServiceCategoriesSyncTest.php` - ✅ CORRIGIDO (6/6 testes passando)
  - **Problema identificado**: Injeção de dependência faltando no ServiceCategoryController
  - **Solução aplicada**: Injetado SyncService no construtor e corrigido tipo no trait
  - **Resultado**: Todos os 6 testes passando após correção
  - **Status**: ✅ **Corrigido e validado**
- ✅ `LoginComprehensiveTest.php` - ✅ CORRIGIDO (16/16 testes passando)
  - **Problema identificado**: URLs incorretas nos endpoints (/v1/auth/token em vez de /api/v1/auth/token)
  - **Solução aplicada**: Correção sistemática de todas as URLs de endpoint
  - **Resultado**: Todos os 16 testes passando após correção
  - **Status**: ✅ **Corrigido e validado**
- ✅ `UserRegistrationTest.php` - ✅ PASSANDO (13/13 testes passando)
  - **Status**: ✅ **Passando - sem correção necessária**
- ✅ `BusinessRegistrationComprehensiveTest.php` - ✅ CORRIGIDO (15/15 testes passando, 1 risky)
  - **Problema identificado**: URLs incorretas nos endpoints (/v1/auth/register-business em vez de /api/v1/auth/register-business)
  - **Solução aplicada**: Correção sistemática de todas as URLs de endpoint
  - **Resultado**: Todos os 15 testes passando após correção (1 teste marcado como risky)
  - **Status**: ✅ **Corrigido e validado**
- ✅ `PasswordResetComprehensiveTest.php` - ✅ CORRIGIDO (18/18 testes passando)
  - **Problema identificado**: Lógica incorreta de validação de expiração de token + URLs incorretas
  - **Solução aplicada**: Corrigido `diffInMinutes()` para usar data antiga como referência + correção de URLs
  - **Resultado**: Todos os 18 testes passando após correção
  - **Status**: ✅ **Corrigido e validado**
- ✅ `RegistrationConcurrencyTest.php` - ✅ CORRIGIDO (3/3 testes passando)
  - **Problema identificado**: URLs incorretas nos endpoints
  - **Solução aplicada**: Correção sistemática de URLs usando sed
  - **Resultado**: Todos os 3 testes passando após correção
  - **Status**: ✅ **Corrigido e validado**
- ✅ `RegistrationI18nTest.php` - ✅ CORRIGIDO (4/4 testes passando)
  - **Problema identificado**: URLs incorretas nos endpoints
  - **Solução aplicada**: Correção sistemática de URLs usando sed
  - **Resultado**: Todos os 4 testes passando após correção
  - **Status**: ✅ **Corrigido e validado**
- ⚠️ `RegistrationSecurityTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (3 failed, 1 risky, 10 passed)
  - **Problema identificado**: Configuração de banco de testes inadequada - tabelas não existem
  - **Status**: ⚠️ **Requer correção de configuração de testes**
- ⚠️ `UserRegistrationTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (11 failed, 2 passed)
  - **Problema identificado**: Mesmo problema de configuração de banco
  - **Status**: ⚠️ **Requer correção de configuração de testes**

#### Unit Tests (Testes Unitários)
Status: 🔄 **Mapeamento em andamento - Problema sistemático identificado**

**Testes Mapeados:**
- ✅ `ServiceCategoryPolicyTest.php` - ✅ PASSANDO (8/8 testes)
- ✅ `ServiceCategoryRepositoryTest.php` - ✅ PASSANDO (9/9 testes)
- ⚠️ `TenantContextTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (3 failed, 1 passed)
  - **Problema identificado**: Mesmo problema de configuração de banco
  - **Status**: ⚠️ **Requer correção de configuração de testes**
- ⚠️ `SyncServiceTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (1 failed)
  - **Problema identificado**: Mesmo problema de configuração de banco - afeta testes Unit que usam factories
  - **Status**: ⚠️ **Requer correção de configuração de testes**
- ✅ `ExampleTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Teste básico funcionando corretamente**
- ✅ `LangConsistencyTest.php` - ✅ PASSANDO (1 teste, 4 assertions)
  - **Status**: ✅ **Teste de consistência de idiomas funcionando**
- ✅ `FactoriesGeneratedTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de factories geradas funcionando**
- ✅ `ModelRelationsTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de relações de modelo funcionando**
- ✅ `ReverseRelationsTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de relações reversas funcionando**
- ✅ `SoftDeletesTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de soft deletes funcionando**
- ✅ `BaseSyncRequestTest.php` - ✅ PASSANDO (3/3 testes, 6 assertions)
  - **Status**: ✅ **Validação de requests de sync funcionando**
- ✅ `BelongsToManyTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de relações belongs to many funcionando**
- ✅ `RepositoryBindingTest.php` - ✅ PASSANDO (1/1 teste)
  - **Status**: ✅ **Verificação de binding de repositórios funcionando**
- ⚠️ `BusinessServiceTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO**
  - **Problema identificado**: Mesmo problema de configuração de banco - afeta testes Unit que usam factories
  - **Status**: ⚠️ **Requer correção de configuração de testes**
- ⚠️ `EvolutionServiceTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (16 failed)
  - **Problema identificado**: Mesmo problema de configuração de banco - afeta testes Unit que usam factories
  - **Status**: ⚠️ **Requer correção de configuração de testes**

#### Integration Tests (Testes de Integração)
Status: 🔄 **Mapeamento iniciado - Problema sistemático identificado**

**Testes Mapeados:**
- ⚠️ `ServiceCategoryFlowTest.php` - ❌ **PROBLEMA DE CONFIGURAÇÃO** (46 failed)
  - **Problema identificado**: Mesmo problema de configuração de banco - afeta testes Integration que usam factories
  - **Status**: ⚠️ **Requer correção de configuração de testes**

---

## 🚨 **Problema Sistemático Identificado**

### Configuração de Banco de Testes
**Status**: 🔴 **CRÍTICO - Afeta múltiplos testes**

**Descrição do Problema:**
- Múltiplos testes Feature, Unit e Integration falham com erro: `"SQLSTATE[HY000]: General error: 1 no such table: market_verticals"`
- Problema afeta: `RegistrationSecurityTest`, `UserRegistrationTest`, `TenantContextTest`, `EvolutionServiceTest`, `BusinessServiceTest`, `ServiceCategoryFlowTest` e provavelmente outros
- Causa: Migrations não estão sendo aplicadas corretamente no banco SQLite in-memory dos testes
- Impacto: Impede mapeamento completo e validação de aproximadamente 70%+ dos testes

**Tentativas de Correção:**
1. ✅ Uso de `RefreshDatabase` trait - falhou
2. ✅ Troca para `DatabaseMigrations` trait - falhou  
3. ✅ Execução manual de migrations no ambiente testing - processo muito lento/demorado
4. ⏳ Investigação de configuração PHPUnit em andamento

**Próximos Passos:**
1. ✅ Identificar causa raiz da falha nas migrations de teste
2. ✅ Corrigir configuração do ambiente de teste
3. ✅ Validar correção em múltiplos testes afetados
4. ✅ Continuar mapeamento sistemático

---

## 🔧 **Correções em Andamento**

### Problema Sistemático - Configuração de Testes
**Status**: 🔄 **Investigação em andamento**

**Detalhes:**
- Erro consistente: `"no such table: market_verticals"` em múltiplos testes
- Afeta testes que usam factories do Laravel (MarketVertical, Business, etc.)
- `RefreshDatabase` e `DatabaseMigrations` não estão funcionando adequadamente

**Ações Executadas:**
1. ✅ Verificado configuração PHPUnit (`phpunit.xml`) - correta
2. ✅ Testado diferentes traits de database - sem sucesso
3. ✅ Tentativa de migração manual - processo interrompido por demora excessiva

**Próximos passos:**
1. ⏳ Investigar ordem de migrations e dependências
2. ⏳ Verificar se há problemas na configuração do SQLite in-memory
3. ⏳ Considerar uso de banco SQLite em arquivo para testes se necessário

#### Integration Tests (Testes de Integração)
Status: ⏳ **Aguardando mapeamento**

---

## 🔧 **Correções em Andamento**

### ServiceCategoriesSyncTest.php - ❌ FALHANDO
**Status**: Analisando causas das falhas

**Detalhes das falhas identificadas:**
- Todos os 6 testes falham com erro 500 no endpoint `/api/v1/service-categories/sync`
- Erro ocorre na linha 210 do teste: `$response->assertStatus(200);`
- Possível causa: Problema no endpoint sync ou estrutura de resposta inesperada

**Próximos passos:**
1. ✅ Investigar endpoint sync no controller
2. ✅ Verificar estrutura de resposta esperada
3. ✅ Corrigir falha por falha, começando pelo primeiro teste
4. ✅ Atualizar status após cada correção

## 📌 Descrição Detalhada

Esta task visa criar um mapeamento completo e atualizado de todos os testes PHPUnit do projeto Alpha Clinic. O objetivo é identificar:

1. **Status de Execução**: Quais testes estão passando, falhando ou sendo saltados
2. **Análise de Falhas**: Causas raiz dos testes que falham
3. **Correção Sistemática**: Corrigir um teste por vez, executando especificamente cada arquivo
4. **Relatório Atualizado**: Manter registro da última execução e progresso

O processo será executado em lotes para manter eficiência, executando apenas testes específicos em vez da suíte completa.

> [!TIP]
> **Contexto de Negócio**: Garantir qualidade e estabilidade do código através de testes funcionais, prevenindo regressões e facilitando refatorações seguras.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] Todos os testes PHPUnit mapeados com status atualizado
- [ ] Relatório completo com data/hora da última execução no topo do documento
- [ ] Todos os testes falhando corrigidos e passando
- [ ] Todos os testes saltados analisados e justificados ou corrigidos
- [ ] Cobertura de testes mantida ou melhorada
- [ ] Documentação de testes atualizada

## 🛠 Plano de Implementação

### 1. Mapeamento Inicial dos Testes

#### Identificação de Arquivos
- [ ] **Feature Tests**: Mapear todos os arquivos em `tests/Feature/`
- [ ] **Unit Tests**: Mapear todos os arquivos em `tests/Unit/`
- [ ] **Integration Tests**: Mapear todos os arquivos em `tests/Integration/`

#### Execução e Status
- [ ] Executar cada arquivo de teste individualmente
- [ ] Registrar status: ✅ PASSANDO, ❌ FALHANDO, ⏭️ SALTANDO
- [ ] Documentar data/hora da última execução

### 2. Análise de Falhas

#### Testes Falhando
- [ ] Para cada teste ❌ FALHANDO:
  - Identificar causa raiz da falha
  - Documentar descrição detalhada do erro
  - Priorizar correção baseada em impacto

#### Testes Saltando
- [ ] Para cada teste ⏭️ SALTANDO:
  - Analisar condição de skip
  - Justificar se skip é apropriado
  - Remover skip se não necessário

### 3. Correção Sistemática

#### Estratégia de Correção
- [ ] Corrigir um teste por vez para isolamento
- [ ] Executar apenas o arquivo específico: `php artisan test caminho/para/Teste.php`
- [ ] Atualizar status imediatamente após correção
- [ ] Commit das correções com mensagens descritivas

#### Priorização
- [ ] **Crítico**: Testes que afetam funcionalidades core
- [ ] **Alto**: Testes de segurança e validação
- [ ] **Médio**: Testes de integração
- [ ] **Baixo**: Testes de edge cases

### 4. Validação Final

#### Relatório Consolidado
- [ ] Atualizar documento com status final
- [ ] Calcular métricas de cobertura
- [ ] Identificar melhorias futuras

#### Qualidade
- [ ] Todos os testes passando
- [ ] Cobertura mantida ou aumentada
- [ ] Código limpo e documentado

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Testes podem ter dependências entre si afetando isolamento
> * Correções podem introduzir regressões em outros testes
> * Alguns testes podem depender de configuração específica do ambiente

* **Q**: Como lidar com testes que dependem de dados externos?
    * **A**: Mockar dependências ou usar factories para isolamento

* **Q**: Quando pular um teste vs corrigi-lo?
    * **A**: Pular apenas se for temporário e justificado (ex: funcionalidade em desenvolvimento)

## 🔗 Referências

* [Documentação PHPUnit](../../55--tech-stack/phpunit.md)
* [Padrões de Teste](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)
* [Análise Anterior](../77--done/TASK-20251228-analise-testes-service-categories.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Padrões de arquitetura
> * **[DevOps](../../40--tech-manual/50--devops/README.md)**: Ambiente de testes
