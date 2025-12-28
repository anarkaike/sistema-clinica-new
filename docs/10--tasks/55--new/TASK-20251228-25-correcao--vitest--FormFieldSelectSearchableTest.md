---
title: Task 20251228-25 - Corrigir FormFieldSelectSearchableTest
subtitle: Resolver problema com propriedade searchable no teste FormFieldSelectSearchable
description: Corrigir falha no FormFieldSelectSearchableTest relacionado à propriedade searchable
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-25

# ✅ Task: 20251228-25 - Corrigir FormFieldSelectSearchableTest

**Corrigir a falha no FormFieldSelectSearchableTest relacionada à propriedade searchable.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `FormField.select.searchable.spec.ts` está falhando com erro relacionado à propriedade searchable.

**Erro identificado:**
- FormField passes searchable=false to FieldInput for select

Este teste valida que o FormField passa corretamente a propriedade searchable para o FieldInput em selects.

> [!TIP]
> **Contexto de Negócio**: A propriedade searchable permite busca em selects grandes, melhorando a usabilidade.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O teste `FormField.select.searchable.spec.ts` executa sem erros
- [ ] searchable=false é passado para FieldInput
- [ ] Para selects, a propriedade é aplicada corretamente
- [ ] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [ ] Identificar a causa da falha na passagem da propriedade
- [ ] Verificar implementação do componente FormField
- [ ] Testar manualmente a propriedade searchable

### 2. Correção da Implementação
- [ ] Corrigir passagem de searchable=false para FieldInput
- [ ] Garantir que funcione especificamente para selects
- [ ] Verificar integração entre componentes

### 3. Validação
- [ ] Executar `FormField.select.searchable.spec.ts` individualmente
- [ ] Verificar que todas as asserções passam
- [ ] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no FormField podem afetar outros tipos de campo

* **Q**: Como deve funcionar a propriedade searchable em selects?
  * **A**: searchable=false deve ser passado para FieldInput

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Componentes Form
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)
