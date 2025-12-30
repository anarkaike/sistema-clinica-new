---
type: task-feature
title: Task 20251228-23 - Corrigir RolesIndexTest
subtitle: Resolver problema com renderização da página no teste RolesIndex
description: Corrigir falha no RolesIndexTest relacionado à renderização da página
author: AI-HOKAGE
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-23

# ✅ Task: 20251228-23 - Corrigir RolesIndexTest

**Corrigir a falha no RolesIndexTest relacionada à renderização da página.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `Index.spec.ts` (Roles) está falhando com erro relacionado à renderização da página.

**Erro identificado:**
- renderiza header e botão Novo Perfil

Este teste valida a correta renderização da página de índice de perfis/roles.

> [!TIP]
> **Contexto de Negócio**: A página de roles é essencial para gestão de permissões.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [x] O teste `Index.spec.ts` (Roles) executa sem erros
- [x] Header é renderizado corretamente
- [x] Botão Novo Perfil é exibido
- [x] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [x] Identificar a causa da falha na renderização
- [x] Verificar implementação da página Roles Index
- [x] Testar manualmente a renderização

### 2. Correção da Implementação
- [x] Corrigir renderização do header
- [x] Garantir que o botão Novo Perfil seja exibido
- [x] Verificar componentes utilizados

### 3. Validação
- [x] Executar `Index.spec.ts` (Roles) individualmente
- [x] Verificar que todas as asserções passam
- [x] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças na página podem afetar outras funcionalidades

* **Q**: Como deve ser exibido o header e botão?
  * **A**: Header com título e botão Novo Perfil

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Páginas Roles
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)

## Conclusão

O teste RolesIndexTest foi corrigido com sucesso. O problema era que EntityIndexPage e ListRoles não estavam stubados, e i18n não estava mockado. Corrigido adicionando stubs para os componentes e mock para i18n.

A página Roles Index agora renderiza corretamente o header e botão Novo Perfil no ambiente de teste.
