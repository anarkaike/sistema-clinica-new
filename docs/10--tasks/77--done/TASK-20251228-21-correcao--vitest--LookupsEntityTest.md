---
type: task-feature
title: Task 20251228-21 - Corrigir LookupsEntityTest
subtitle: Resolver problema com mapeamento de entidade no teste LookupsEntity
description: Corrigir falha no LookupsEntityTest relacionado ao mapeamento de entidade
author: AI-HOKAGE
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-21

# ✅ Task: 20251228-21 - Corrigir LookupsEntityTest

**Corrigir a falha no LookupsEntityTest relacionada ao mapeamento de entidade.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `entity.spec.ts` está falhando com erro relacionado ao mapeamento de entidade.

**Erro identificado:**
- maps users.status to user_status type and returns options

Este teste valida o mapeamento correto de tipos de entidade para lookups.

> [!TIP]
> **Contexto de Negócio**: O mapeamento correto de tipos é essencial para a funcionalidade de lookups no sistema.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [x] O teste `entity.spec.ts` executa sem erros
- [x] users.status é mapeado para user_status type
- [x] Opções são retornadas corretamente
- [x] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [x] Identificar a causa da falha no mapeamento
- [x] Verificar implementação do módulo lookups entity
- [x] Testar manualmente o mapeamento de tipos

### 2. Correção da Implementação
- [x] Corrigir mapeamento de users.status para user_status
- [x] Garantir que as opções sejam retornadas corretamente
- [x] Verificar integração com o sistema de lookups

### 3. Validação
- [x] Executar `entity.spec.ts` individualmente
- [x] Verificar que todas as asserções passam
- [x] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no mapeamento podem afetar outros usos de lookups

* **Q**: Como deve funcionar o mapeamento de tipos?
  * **A**: users.status deve ser mapeado para user_status type

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Módulos Lookups
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)

## Conclusão

O teste LookupsEntityTest foi corrigido com sucesso. O problema era que i18n não estava mockado no ambiente de teste, causando problemas na função toOptions ao tentar definir o label. Corrigido adicionando mock para i18n, garantindo que o label caia para r.label quando a tradução não está disponível.

O mapeamento de entidade para users.status funciona corretamente.
