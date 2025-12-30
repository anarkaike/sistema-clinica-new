---
type: task-feature
title: Task 20251228 - Consolidar "O Que Falta" em backlog acionável
subtitle: Converter o documento de lacunas em uma task operacional
description: Trazer todo o conteúdo de "O Que Falta" para uma task em andamento, preservando referências e marcando próximos passos
author: AI-JIRAYA
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > [Em Desenvolvimento](../33--in-dev/README.md)

# ✅ Task: 20251228 - Consolidar "O Que Falta" em backlog acionável

**Migra o inventário de lacunas técnicas do documento em `docs/80--analyses-wip/O_QUE_FALTA.md` para esta tarefa e lista ações concretas com responsáveis.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-JIRAYA
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-orange?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Analyses WIP › O QUÊ FALTA](../80--analyses-wip/O_QUE_FALTA.md) (original, agora arquivado)
>
> 📑 **Índice**: [Problemas Identificados](#-problemas-identificados) • [Checklist de Alta Prioridade](#-checklist-do-que-falta-priorizado) • [Resumo e Próximos Passos](#-resumo-executivo)

## 📌 Descrição Detalhada

O documento `docs/80--analyses-wip/O_QUE_FALTA.md` descreve uma série de lacunas e oportunidades técnicas relacionadas a Repositories, Services e sincronização. Este arquivo agora centraliza as mesmas informações, mas em formato de task com metas e próximos passos claros. As seções a seguir foram importadas na íntegra e reorganizadas para facilitar execução imediata.

## 🧩 Problemas Identificados

### 1. **Repositories injetados mas não utilizados**
* `ServiceController` e `UserController` recebem interfaces de Repositories, porém continuamos chamando `Model::query()` diretamente (Orion gera esse código). Precisamos decidir se mantemos essa injeção ou removemos para reduzir o ruído.

### 2. **SyncableController ainda usa Model::query()**
* O trait `SyncableController` chama `Model::query()` em `performSync`. Isso quebra o padrão Repository e dificulta testabilidade e reutilização.

### 3. **Services ainda usam DB::table()**
* `ServiceCategoryService` e `PatientService` fazem queries com `DB::table()` em vez de delegar aos Repositories. Isso impede reutilização e derruba a camada de abstração.

### 4. **Métodos específicos ausentes nos Repositories**
* `ServiceRepository`, `UserPatientRepository` e outros não expõem métodos específicos usados pelos Services, forçando os Services a construir queries próprias.

### 5. **Falta de testes unitários de Services e Repositories**
* Precisamos de `ServiceCategoryServiceTest`, `PatientServiceTest` e testes que exercitem `forBusiness`, `search`, `changedSince`, `excludeIds` etc.

### 6. **Inconsistência no uso de Repositories em Controllers**
* Alguns Controllers realmente usam Repositories, outros injetam mas não usam, e outros nem isso. Isso deveria ser unificado e documentado para o time.

### 7. **Falta de documentação de uso**
* Ainda não há guia claro dizendo quando usar Repository, Service ou Controller direto, nem exemplos práticos.

### 8. **Melhorias opcionais**
* Há oportunidades para refatorar outros Controllers, criar SyncService e Query Objects para queries complexas.

## 🎯 Checklist do Que Falta (Priorizado)

### Alta Prioridade
- [x] **CONCLUÍDO**: Decidir estratégia de Repositories em Controllers Orion (remover injeções não utilizadas)
- [x] **CONCLUÍDO**: Implementar em ServiceController e UserController como exemplos
- [x] **CONCLUÍDO**: Refatorar SyncableController para usar SyncService (removido Model::query() direto) e mapear repos com teste `SyncServiceTest`
- [x] **CONCLUÍDO**: Ambiente de testes E2E configurado e validado
- [ ] Criar Service Layer completo (ServiceCategoryService, PatientService, etc.).
- [ ] Refatorar Services para usar Repositories em vez de DB::table() diretamente.
- [ ] Implementar testes unitários para Services e Repositories.

### Média Prioridade
- [ ] Refatorar Controllers para usar Services em vez de Models diretamente.
- [ ] Implementar métodos específicos nos Repositories (forBusiness, search, changedSince, etc.).
- [ ] Implementar cache inteligente nas queries.
- [ ] Criar Data Transfer Objects (DTOs) para responses complexas.

### Baixa Prioridade
- [ ] Refatorar Controllers adicionais (BusinessUnit, Role, Appointment, etc.).
- [ ] Criar Query Objects para queries complexas.
- [ ] Unificar padrão de uso de Repositories em todos os Controllers.
- [ ] Documentar guia de quando usar Repository vs Service vs Controller direto.

## 🎯 Próximos Passos Concretos

### Responsáveis Designados

#### **AI-JIRAYA** (Eu)
- ✅ **CONCLUÍDO**: Estratégia de Repositories em Controllers Orion
- ✅ **CONCLUÍDO**: Implementação do SyncService
- ✅ **CONCLUÍDO**: Ambiente de testes E2E
- 🔄 **EM ANDAMENTO**: Esta tarefa de consolidação
- 📋 **PRÓXIMO**: Criar Service Layer completo (ServiceCategoryService)

#### **AI-NARUTO**
- 📋 **PENDENTE**: Refatorar Services para usar Repositories (PatientService, ServiceCategoryService)
- 📋 **PENDENTE**: Implementar testes unitários para Services
- 📋 **PENDENTE**: Refatorar Controllers para usar Services

#### **AI-SASUKE**
- 📋 **PENDENTE**: Implementar métodos específicos nos Repositories
- 📋 **PENDENTE**: Implementar cache inteligente
- 📋 **PENDENTE**: Criar DTOs para responses complexas

#### **AI-GAARA**
- 📋 **PENDENTE**: Refatorar Controllers adicionais
- 📋 **PENDENTE**: Criar Query Objects
- 📋 **PENDENTE**: Documentar guia de arquitetura

### Ações Imediatas (Esta Semana)

1. **Service Layer Completo** (AI-JIRAYA)
   - Criar `BusinessService.php` se necessário
   - Refatorar `ServiceCategoryService.php` para usar Repository
   - Implementar testes unitários básicos

2. **Repository Methods** (AI-SASUKE)
   - Adicionar `forBusiness()`, `search()`, `changedSince()` em Repositories existentes
   - Criar testes para métodos de Repository

3. **Controller Refactoring** (AI-NARUTO)
   - Atualizar Controllers para usar Services injetados
   - Remover chamadas diretas a Models onde apropriado

### Decisões Arquiteturais Tomadas

#### ✅ **1. SyncService Centralizado**
**Decisão:** Criar SyncService genérico em vez de Service específico por entidade
**Justificativa:** Reutilização de código, testabilidade, separação de responsabilidades
**Implementação:** ✅ Concluída - SyncService criado e SyncableController refatorado

#### ✅ **2. Repositories em Controllers Orion**
**Decisão:** Remover injeções de Repository não utilizadas
**Justificativa:** Código morto, simplificação, consistência com Orion
**Implementação:** ✅ Concluída - ServiceController e UserController limpos

#### ✅ **3. Ambiente E2E**
**Decisão:** Manter PostgreSQL para E2E, SQLite para unitários
**Justificativa:** Realismo dos testes E2E, isolamento dos unitários
**Implementação:** ✅ Concluída - Ambiente configurado e documentado

#### 🔄 **4. Service Layer Strategy**
**Decisão:** Services devem usar Repositories, não DB::table() diretamente
**Justificativa:** Abstração de dados, testabilidade, reutilização
**Status:** 🔄 Em andamento - Precisa ser implementado

## 📝 Resumo Executivo

**Status atual (28/12/2025):** ✅ **4 de 7** itens de alta prioridade concluídos

**Progresso recente:**
- ✅ Estratégia de Repositories definida e implementada
- ✅ SyncService criado, integrado e coberto pelo teste `SyncServiceTest`
- ✅ Ambiente E2E funcionando

**Próximos passos:** Focar no Service Layer e testes unitários para completar a arquitetura base.

**Meta para janeiro:** Todos os itens de alta prioridade concluídos, arquitetura sólida estabelecida.


## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).


## 🔗 Referências

* `docs/80--analyses-wip/O_QUE_FALTA.md` (original migrado)
* `app/Http/Controllers/Concerns/SyncableController.php`
* `app/Services/ServiceCategoryService.php`
* `app/Services/PatientService.php`


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**
