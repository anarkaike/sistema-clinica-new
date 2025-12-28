---
title: Task 20251228-15 - Corrigir BusinessUnitRelationsTest
subtitle: Resolver múltiplos problemas em relacionamentos no teste BusinessUnitRelations
description: Corrigir falhas no BusinessUnitRelationsTest relacionadas a múltiplos problemas em relacionamentos
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-15

# ✅ Task: 20251228-15 - Corrigir BusinessUnitRelationsTest

**Corrigir as falhas no BusinessUnitRelationsTest relacionadas a múltiplos problemas em relacionamentos.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output composer test](../80--analyses-wip/composer-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `BusinessUnitRelationsTest.php` está falhando com múltiplos erros relacionados a relacionamentos.

**Erro identificado:**
- business unit has many business unit hours
- business unit hours are deleted when unit is deleted
- business unit hours relationship with eager loading
- business unit can load business and hours together
- business unit has many memberships
- business unit has many services
- business unit has many sales
- business unit has many transactions
- business unit has many appointments
- business unit can load multiple relationships
- business unit relationship counts work
- business unit soft deletes preserve relationships

Este teste valida os relacionamentos do modelo BusinessUnit com várias entidades relacionadas.

> [!TIP]
> **Contexto de Negócio**: Relacionamentos corretos garantem integridade e eficiência nas operações de negócio.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O teste `BusinessUnitRelationsTest.php` executa sem erros
- [ ] Todos os relacionamentos has many funcionam
- [ ] Eager loading e soft deletes funcionam corretamente
- [ ] Contagens de relacionamentos estão precisas

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [ ] Identificar as causas das falhas em cada relacionamento
- [ ] Verificar definições dos métodos hasMany no modelo BusinessUnit
- [ ] Testar manualmente os relacionamentos

### 2. Correção da Implementação
- [ ] Corrigir os métodos hasMany para todas as entidades relacionadas
- [ ] Garantir que as chaves estrangeiras estejam corretas
- [ ] Verificar configurações de soft delete e eager loading

### 3. Validação
- [ ] Executar `BusinessUnitRelationsTest.php` individualmente
- [ ] Verificar que todas as asserções passam
- [ ] Executar junto com outros testes para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças nos relacionamentos podem afetar queries existentes

* **Q**: Quais são as chaves estrangeiras e configurações esperadas para cada relacionamento?
  * **A**: Verificar as migrações e documentação do modelo BusinessUnit

## 🔗 Referências

* [Análise Output composer test](../80--analyses-wip/composer-test-console-output.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Modelos e Relacionamentos
> * **[Testes Unitários](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)
