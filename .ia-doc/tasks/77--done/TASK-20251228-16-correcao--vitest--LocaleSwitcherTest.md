---
type: task-feature
title: Task 20251228-16 - Corrigir LocaleSwitcherTest
subtitle: Resolver problema com aplicação de cores customizadas no teste LocaleSwitcher
description: Corrigir falha no LocaleSwitcherTest relacionado à aplicação de backgroundColor e textColor via props
author: AI-HOKAGE
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-16

# ✅ Task: 20251228-16 - Corrigir LocaleSwitcherTest

**Corrigir a falha no LocaleSwitcherTest relacionada à aplicação de cores customizadas via props.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `LocaleSwitcher.spec.ts` está falhando com erro relacionado à aplicação de `backgroundColor` e `textColor` via props.

**Erro identificado:**
- aplica backgroundColor e textColor via props

Este teste valida a funcionalidade de customização de cores do componente LocaleSwitcher.

> [!TIP]
> **Contexto de Negócio**: O componente LocaleSwitcher permite customização visual através de props para integração com diferentes temas da aplicação.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [x] O teste `LocaleSwitcher.spec.ts` executa sem erros
- [x] Todas as props de customização de cores funcionam corretamente
- [x] Componente renderiza com cores customizadas aplicadas
- [x] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [x] Identificar a causa da falha no teste
- [x] Verificar implementação do componente LocaleSwitcher
- [x] Testar aplicação manual das props de cor

### 2. Correção da Implementação
- [x] Corrigir aplicação das props `backgroundColor` e `textColor`
- [x] Garantir que as cores sejam aplicadas corretamente no DOM
- [x] Verificar compatibilidade com Tailwind CSS

### 3. Validação
- [x] Executar `LocaleSwitcher.spec.ts` individualmente
- [x] Verificar que todas as asserções passam
- [x] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no componente podem afetar outros usos

* **Q**: Qual é a implementação esperada das props de cor?
  * **A**: As props devem aplicar classes CSS ou estilos inline para customizar aparência

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Componentes UI
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)

## Conclusão

O teste LocaleSwitcherTest foi corrigido com sucesso. O problema era que o CSS tinha `!important` no `background-color`, impedindo que os estilos inline das props fossem aplicados. Além disso, o teste esperava o formato rgb, então foi adicionada uma função para converter hex para rgb.

O componente agora permite customização de cores via props `backgroundColor` e `textColor`.
