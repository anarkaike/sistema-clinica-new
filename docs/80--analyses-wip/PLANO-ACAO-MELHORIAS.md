---
title: Plano de Ação - Melhorias
subtitle: Resolução de Questões do Relatório
description: Plano de ação detalhado para resolução de questões identificadas no relatório de padrões.
last_updated: 2025-12-27
author: Sistema Clínica Team
status: draft
---

> 🏠 [Docs](../README.md) > [Analyses WIP](./README.md) > Plano de Ação - Melhorias

# 📋 Plano de Ação - Resolução de Questões do Relatório

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

**Data:** 2025-01-XX
**Baseado em:** [RELATORIO-PADROES-E-LACUNAS.md](RELATORIO-PADROES-E-LACUNAS.md)

---

## 📊 Resumo Executivo

Este plano de ação aborda as questões levantadas no relatório de padrões, organizadas por prioridade e tipo de ação (documentação vs código).

### Status Atual

- ✅ **Documentação:** 22 documentos criados (100% das lacunas críticas resolvidas)
- ⚠️ **Código:** Algumas inconsistências e melhorias identificadas
- ⚠️ **Padrões:** Alguns padrões incompletos ou inconsistentes

---

## 🎯 Objetivos

1. **Resolver inconsistências arquiteturais** (Repositories, Observers, Services)
2. **Completar implementações incompletas** (Observers faltantes)
3. **Melhorar organização do código** (migrar lógica de Controllers para Services)
4. **Documentar padrões restantes** (Soft Deletes, detalhes adicionais)

---

## 📋 Plano de Ação Detalhado

### FASE 1: Decisões Arquiteturais (Crítico)

#### 1.1 Decidir sobre Repositories Pattern

**Problema Identificado:**
- 44+ Repositories criados com interfaces
- Repositories não são usados nos Controllers (Controllers usam Models diretamente)
- Padrão inconsistente e confuso

**Análise Realizada:**
- ✅ Verificado: Nenhum Controller usa Repositories (grep não encontrou imports)
- ✅ Verificado: 44 Repositories criados mas não utilizados
- ✅ Verificado: Controllers usam Models diretamente via Orion
- ✅ Conclusão: Repositories são código morto (dead code)

**Opções:**

**Opção A: Remover Repositories (Recomendado)**
- **Ação:** Remover todos os Repositories e Interfaces não utilizados
- **Justificativa:**
  - Controllers já usam Models diretamente via Orion
  - Adiciona complexidade sem benefício
  - Laravel/Orion já fornece abstração suficiente
- **Esforço:** Médio (remoção + testes)
- **Risco:** Baixo (não são usados)

**Opção B: Manter e Usar Repositories**
- **Ação:** Migrar Controllers para usar Repositories
- **Justificativa:**
  - Abstração adicional pode ser útil para testes
  - Separação de responsabilidades
- **Esforço:** Alto (refatoração de todos os Controllers)
- **Risco:** Médio (mudança significativa)

**Opção C: Manter Apenas Quando Necessário**
- **Ação:** Manter Repositories apenas para casos complexos
- **Justificativa:**
  - Flexibilidade para casos especiais
  - Não força padrão onde não é necessário
- **Esforço:** Baixo (documentar quando usar)
- **Risco:** Baixo

**Recomendação:** **Opção A** - Remover Repositories não utilizados

**Tarefas:**
1. [ ] Criar script para identificar Repositories não utilizados
2. [ ] Remover Repositories e Interfaces não utilizados
3. [ ] Remover binding do `RepositoryServiceProvider`
4. [ ] Atualizar documentação removendo referências a Repositories
5. [ ] Executar testes para garantir que nada quebrou

**Arquivos Afetados:**
- `app/Repositories/*` (44 arquivos)
- `app/Repositories/Contracts/*` (44 interfaces)
- `app/Providers/RepositoryServiceProvider.php`
- Documentação relacionada

---

#### 1.2 Completar Implementação de Observers

**Problema Identificado:**
- Apenas 2 Observers implementados (`UserObserver`, `ServiceObserver`)
- Muitas entidades poderiam se beneficiar de Observers

**Análise Necessária:**
- [ ] Identificar entidades que precisam de Observers
- [ ] Definir quais side effects são necessários
- [ ] Priorizar por impacto

**Status Atual:**
- ✅ `ModelObserver` genérico existe e dispara eventos `ModelChanged` para todos os Models
- ✅ `UserObserver` específico existe e cria `Membership` automaticamente
- ⚠️ Observers específicos faltantes para lógica de negócio customizada

**Entidades que Precisam de Observers Específicos:**

**Alta Prioridade:**
1. **Business** - Criar `BusinessUnit` padrão ao criar Business
2. **Membership** - Invalidar cache de permissões ao criar/atualizar
3. **Appointment** - Criar notificações ao criar/atualizar
4. **Sale** - Calcular totais ao criar/atualizar `SaleItem`

**Média Prioridade:**
5. **ServiceCategory** - Atualizar contadores ao criar/atualizar Services
6. **Transaction** - Atualizar saldo do Business
7. **SystemNotification** - Invalidar cache de notificações

**Nota:** `ModelObserver` genérico já cobre eventos básicos. Observers específicos são para lógica de negócio customizada.

**Tarefas:**
1. [ ] Criar `BusinessObserver` - Criar BusinessUnit padrão
2. [ ] Criar `MembershipObserver` - Invalidar cache de permissões
3. [ ] Criar `AppointmentObserver` - Criar notificações
4. [ ] Criar `SaleObserver` - Calcular totais
5. [ ] Registrar Observers no `AppServiceProvider`
6. [ ] Criar testes para cada Observer
7. [ ] Documentar padrões de Observers

**Arquivos a Criar:**
- `app/Observers/BusinessObserver.php`
- `app/Observers/MembershipObserver.php`
- `app/Observers/AppointmentObserver.php`
- `app/Observers/SaleObserver.php`

**Arquivos a Atualizar:**
- `app/Providers/AppServiceProvider.php` (registro)
- `docs/padroes-backend/observers.md` (exemplos)

---

#### 1.3 Migrar Lógica de Negócio para Services

**Problema Identificado:**
- Apenas 4 Services implementados
- Alguns Controllers têm lógica complexa que deveria estar em Services

**Análise Necessária:**
- [ ] Identificar Controllers com lógica complexa
- [ ] Priorizar por complexidade e impacto
- [ ] Definir quando criar Service

**Controllers que Precisam de Services:**

**Alta Prioridade:**
1. **BusinessController** - Lógica de merge de `colors` e `images` (método `mergeAssoc`)
2. **SaleController** - Cálculo de totais, validações de estoque (se existir lógica complexa)
3. **TransactionController** - Processamento de pagamentos (se existir lógica complexa)

**Média Prioridade:**
4. **AppointmentController** - Validações de conflitos de horário (se existir)
5. **UserController** - Lógica de criação com validações complexas (se existir)

**Análise:**
- `BusinessController` tem lógica de merge que deveria estar em `BusinessService`
- Outros controllers parecem simples (usam apenas Orion)
- Verificar métodos customizados além do CRUD padrão

**Tarefas:**
1. [ ] Criar `BusinessService` - Método `mergeColorsAndImages()` para lógica de merge
2. [ ] Migrar lógica de `BusinessController::mergeAssoc()` para Service
3. [ ] Verificar outros Controllers por lógica complexa
4. [ ] Criar Services adicionais conforme necessário
5. [ ] Atualizar testes para usar Services
6. [ ] Documentar quando criar Service

**Arquivos a Criar:**
- `app/Services/BusinessService.php` (prioritário)
- Outros Services conforme análise adicional

**Arquivos a Atualizar:**
- `app/Http/Controllers/Api/BusinessController.php` (usar Service)
- Testes relacionados
- `docs/padroes-backend/services.md`

---

### FASE 2: Melhorias de Código (Importante)

#### 2.1 Documentar Estratégia de Soft Deletes

**Problema Identificado:**
- Soft Deletes usado extensivamente mas não documentado
- Não há guia sobre quando usar vs hard delete
- Impacto em relacionamentos não documentado

**Tarefas:**
1. [ ] Adicionar seção em `docs/padroes-backend/models.md` sobre Soft Deletes
2. [ ] Documentar estratégia de uso
3. [ ] Explicar impacto em relacionamentos
4. [ ] Criar guia de quando usar soft vs hard delete

**Conteúdo a Adicionar:**
- Quando usar Soft Deletes
- Impacto em relacionamentos (`withTrashed()`, `onlyTrashed()`)
- Performance e índices
- Sync de exclusões (tombstones)

---

#### 2.2 Expandir Documentação de Requests (Orion)

**Problema Identificado:**
- Requests mencionados mas sem detalhes sobre estrutura Orion
- Não explica `commonRules()` vs `storeRules()` vs `updateRules()`

**Tarefas:**
1. [ ] Expandir seção em `guia-adicao-entidade.md` sobre Requests
2. [ ] Documentar estrutura de regras Orion
3. [ ] Explicar quando usar cada método
4. [ ] Adicionar exemplos de validação de relacionamentos

---

#### 2.3 Expandir Documentação de API Layer (Frontend)

**Problema Identificado:**
- `entityApiFactory` mencionado mas sem detalhes
- Não explica normalização e `listNoCache`

**Tarefas:**
1. [ ] Expandir seção em `guia-adicao-entidade.md` sobre API Layer
2. [ ] Documentar normalização de dados
3. [ ] Explicar quando usar `listNoCache`
4. [ ] Documentar tratamento de ETag/304

---

### FASE 3: Melhorias de Qualidade (Desejável)

#### 3.1 Definir Metas de Cobertura de Testes

**Problema Identificado:**
- Não há documentação sobre cobertura esperada
- Não há metas definidas

**Tarefas:**
1. [ ] Definir metas de cobertura por camada:
   - Controllers: 80%+
   - Models (scopes/métodos customizados): 70%+
   - Services: 90%+
   - Policies: 100%
2. [ ] Adicionar seção em `docs/padroes-testes/backend.md`
3. [ ] Adicionar seção em `docs/padroes-testes/frontend.md`
4. [ ] Configurar ferramenta de cobertura (se não existir)

---

#### 3.2 Revisar e Padronizar Factories

**Problema Identificado:**
- Factories existem mas podem não seguir padrões consistentes
- Algumas podem não incluir `business_id` corretamente

**Tarefas:**
1. [ ] Auditar todas as Factories
2. [ ] Garantir que todas incluem `business_id` quando aplicável
3. [ ] Criar estados customizados quando necessário
4. [ ] Documentar convenções em `docs/padroes-database/factories-seeders.md`

---

#### 3.3 Melhorar Documentação de Bibliotecas

**Problema Identificado:**
- Bibliotecas principais mencionadas mas sem guias de uso
- Falta documentação sobre integração Inertia

**Tarefas:**
1. [ ] Expandir `docs/bibliotecas/backend.md` com:
   - Guia de uso do Orion
   - Autenticação Sanctum
   - Integração Inertia
2. [ ] Expandir `docs/bibliotecas/frontend.md` com:
   - Guia de Pinia stores
   - Zod schemas
   - MSW para testes

---

## 📅 Cronograma Sugerido

### Semana 1: Decisões e Planejamento
- [ ] Decisão sobre Repositories (Opção A recomendada)
- [ ] Análise de Observers necessários
- [ ] Análise de Services necessários

### Semana 2: Implementação Crítica
- [ ] Remover Repositories não utilizados (se Opção A)
- [ ] Criar Observers prioritários
- [ ] Criar Services prioritários

### Semana 3: Melhorias e Documentação
- [ ] Expandir documentação (Soft Deletes, Requests, API Layer)
- [ ] Definir metas de cobertura
- [ ] Revisar Factories

### Semana 4: Testes e Validação
- [ ] Criar testes para novos Observers/Services
- [ ] Executar suite completa de testes
- [ ] Validar que nada quebrou

---

## 🎯 Métricas de Sucesso

### Objetivos Quantitativos

1. **Repositories:**
   - [ ] 0 Repositories não utilizados (se remover)
   - [ ] OU 100% dos Controllers usando Repositories (se manter)

2. **Observers:**
   - [ ] 6+ Observers implementados (atualmente 2)
   - [ ] 100% das entidades críticas com Observers

3. **Services:**
   - [ ] 7+ Services implementados (atualmente 4)
   - [ ] 0 Controllers com lógica complexa

4. **Documentação:**
   - [ ] 100% dos padrões documentados
   - [ ] Todas as lacunas do relatório resolvidas

5. **Testes:**
   - [ ] Metas de cobertura definidas
   - [ ] Testes para todos os novos Observers/Services

### Objetivos Qualitativos

1. **Consistência:** Padrões consistentes em todo o código
2. **Clareza:** Código mais fácil de entender e manter
3. **Manutenibilidade:** Facilita onboarding de novos desenvolvedores

---

## ⚠️ Riscos e Mitigações

### Risco 1: Remover Repositories Pode Quebrar Código

**Mitigação:**
- Verificar uso antes de remover
- Executar testes completos após remoção
- Manter backup do código removido

### Risco 2: Criar Observers Pode Introduzir Bugs

**Mitigação:**
- Criar testes antes de implementar
- Implementar um Observer por vez
- Revisar código cuidadosamente

### Risco 3: Migrar Lógica para Services Pode Quebrar Funcionalidades

**Mitigação:**
- Migrar gradualmente
- Manter testes existentes
- Validar comportamento após cada migração

---

## 📝 Checklist de Execução

### Pré-requisitos
- [ ] Relatório de padrões revisado e aprovado
- [ ] Decisões arquiteturais tomadas
- [ ] Plano de ação aprovado

### Execução
- [ ] Fase 1: Decisões Arquiteturais
  - [ ] Decisão sobre Repositories
  - [ ] Implementação de Observers
  - [ ] Criação de Services
- [ ] Fase 2: Melhorias de Código
  - [ ] Documentação de Soft Deletes
  - [ ] Expansão de documentação de Requests
  - [ ] Expansão de documentação de API Layer
- [ ] Fase 3: Melhorias de Qualidade
  - [ ] Metas de cobertura
  - [ ] Revisão de Factories
  - [ ] Melhoria de documentação de Bibliotecas

### Validação
- [ ] Todos os testes passando
- [ ] Cobertura de testes mantida/aumentada
- [ ] Documentação atualizada
- [ ] Código revisado e aprovado

---

## 🔄 Próximos Passos

1. **Revisar este plano** e aprovar decisões arquiteturais
2. **Priorizar tarefas** conforme necessidade do projeto
3. **Iniciar execução** pela Fase 1 (Decisões Arquiteturais)
4. **Validar progresso** semanalmente

---

**Última atualização**: 2025-01-XX
**Status**: Aguardando aprovação para execução
