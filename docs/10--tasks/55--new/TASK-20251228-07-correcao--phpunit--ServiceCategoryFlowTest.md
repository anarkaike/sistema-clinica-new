---
title: Task 20251228-07 - Corrigir ServiceCategoryFlowTest
subtitle: Resolver problema de configuração de banco no teste de fluxo de categorias de serviço
description: Corrigir falhas no ServiceCategoryFlowTest causadas por problema de configuração de banco
author: AI-JIRAYA
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-07

# ✅ Task: 20251228-07 - Corrigir ServiceCategoryFlowTest

**Corrigir as falhas no ServiceCategoryFlowTest causadas por problema de configuração de banco de testes.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-JIRAYA

> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `ServiceCategoryFlowTest.php` está falhando com erro de configuração de banco de testes. Especificamente, está tentando acessar a tabela `market_verticals` que não existe no ambiente de teste.

**Erro identificado:**
```
SQLSTATE[HY000]: General error: 1 no such table: market_verticals
```

Este é um problema sistemático que afeta múltiplos testes, onde as migrations não estão sendo aplicadas corretamente no banco SQLite in-memory usado pelos testes.

> [!TIP]
> **Contexto de Negócio**: Este teste valida os fluxos de trabalho completos relacionados a categorias de serviço, incluindo criação, atualização e sincronização.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O teste `ServiceCategoryFlowTest.php` executa sem erros
- [ ] Todos os fluxos de categoria de serviço funcionam
- [ ] Integração entre componentes validada
- [ ] Banco de testes configurado corretamente

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [ ] Identificar causa raiz do problema de migrations nos testes
- [ ] Verificar configuração do PHPUnit e banco de testes
- [ ] Testar diferentes abordagens de setup do banco

### 2. Correção da Configuração
- [ ] Corrigir aplicação de migrations no ambiente de teste
- [ ] Garantir que tabelas necessárias sejam criadas
- [ ] Verificar isolamento entre testes

### 3. Validação
- [ ] Executar `ServiceCategoryFlowTest.php` individualmente
- [ ] Verificar que todas as asserções passam
- [ ] Executar junto com outros testes para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Problema pode afetar outros testes que usam o mesmo padrão

* **Q**: Qual é a causa raiz do problema de migrations?
    * **A**: Migrations não estão sendo aplicadas no banco SQLite in-memory dos testes

## 🔗 Referências

* [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Configuração de testes
