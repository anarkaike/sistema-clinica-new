---
title: Task 20251228-26 - Corrigir CardSoftBlackTextColorTest
subtitle: Resolver problema com cor do texto no modo claro no teste CardSoftBlackTextColor
description: Corrigir falha no CardSoftBlackTextColorTest relacionado à cor do texto no modo claro
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-26

# ✅ Task: 20251228-26 - Corrigir CardSoftBlackTextColorTest

**Corrigir a falha no CardSoftBlackTextColorTest relacionada à cor do texto no modo claro.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `Card.soft.black.text-color.spec.ts` está falhando com erro relacionado à cor do texto no modo claro.

**Erro identificado:**
- does not force text-white in soft black (light mode)

Este teste valida que o componente Card soft black não força text-white no modo claro.

> [!TIP]
> **Contexto de Negócio**: No modo claro, o texto deve ser legível, não forçado para branco.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O teste `Card.soft.black.text-color.spec.ts` executa sem erros
- [ ] Soft black não força text-white no modo claro
- [ ] Texto permanece legível
- [ ] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [ ] Identificar por que text-white está sendo forçado
- [ ] Verificar implementação do componente Card soft black
- [ ] Testar no modo claro

### 2. Correção da Implementação
- [ ] Remover forcing de text-white no modo claro
- [ ] Garantir que o texto seja legível
- [ ] Verificar estilos CSS aplicados

### 3. Validação
- [ ] Executar `Card.soft.black.text-color.spec.ts` individualmente
- [ ] Verificar que todas as asserções passam
- [ ] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no componente podem afetar outros estilos

* **Q**: Como deve funcionar a cor do texto em soft black no modo claro?
  * **A**: Não deve forçar text-white, deve usar cor apropriada para legibilidade

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Componentes UI
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)
