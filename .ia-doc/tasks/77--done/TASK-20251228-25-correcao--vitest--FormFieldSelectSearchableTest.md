---
type: task-feature
title: Task 20251228-25 - Corrigir FormFieldSelectSearchableTest
subtitle: Resolver problema com propriedade searchable no teste FormFieldSelectSearchable
description: Corrigir falha no FormFieldSelectSearchableTest relacionado à propriedade searchable
author: AI-HOKAGE
status: completed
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

- [x] O teste `FormField.select.searchable.spec.ts` executa sem erros
- [x] searchable=false é passado para FieldInput
- [x] Para selects, a propriedade é aplicada corretamente
- [x] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [x] Identificar a causa da falha na passagem da propriedade
- [x] Verificar implementação do componente FormField
- [x] Testar manualmente a propriedade searchable

### 2. Correção da Implementação
- [x] Corrigir passagem de searchable=false para FieldInput
- [x] Garantir que funcione especificamente para selects
- [x] Verificar integração entre componentes

### 3. Validação
- [x] Executar `FormField.select.searchable.spec.ts` individualmente
- [x] Verificar que todas as asserções passam
- [x] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no FormField podem afetar outros tipos de campo

* **Q**: Como deve funcionar a propriedade searchable em selects?
  * **A**: searchable=false deve ser passado para FieldInput

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Componentes Form
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)

## Conclusão

O `FormField` não estava repassando o prop `searchable` para o `FieldInput`, então o select continuava considerado pesquisável mesmo com `searchable=false`. Adicionamos o binding explícito `:searchable="searchable"` no componente e o teste `FormField.select.searchable.spec.ts` agora passa isoladamente. Conteúdo validado, sem impacto colateral em outros tipos de campo.
