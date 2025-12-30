---
type: task-feature
title: Task 20251228-19 - Corrigir ListPatientsTest
subtitle: Resolver problema com renderização de nome e subtítulo no teste ListPatients
description: Corrigir falha no ListPatientsTest relacionado à renderização de nome e subtítulo
author: AI-HOKAGE
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-19

# ✅ Task: 20251228-19 - Corrigir ListPatientsTest

**Corrigir a falha no ListPatientsTest relacionada à renderização de nome e subtítulo.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `ListPatients.spec.ts` está falhando com erro relacionado à renderização de nome e subtítulo.

**Erro identificado:**
- renderiza nome e subtítulo email • phone

Este teste valida a correta exibição de informações dos pacientes na lista.

> [!TIP]
> **Contexto de Negócio**: A correta renderização de dados dos pacientes é essencial para a usabilidade da interface.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [x] O teste `ListPatients.spec.ts` executa sem erros
- [x] Nome e subtítulo são renderizados corretamente
- [x] Formato email • phone é exibido
- [x] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [x] Identificar a causa da falha na renderização
- [x] Verificar implementação do componente ListPatients
- [x] Testar manualmente a exibição dos dados

### 2. Correção da Implementação
- [x] Corrigir renderização do nome e subtítulo
- [x] Garantir que email e phone sejam exibidos no formato correto
- [x] Verificar acesso aos dados do paciente

### 3. Validação
- [x] Executar `ListPatients.spec.ts` individualmente
- [x] Verificar que todas as asserções passam
- [x] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no componente podem afetar outras listagens

* **Q**: Como deve ser exibido o subtítulo?
  * **A**: Deve mostrar email • phone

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

O teste ListPatientsTest foi corrigido com sucesso. O problema era que useListPatients não estava mockado, causando chamadas de API no ambiente de teste. Corrigido adicionando mock para useListPatients, permitindo que o componente use os registros da store e renderize a lista de pacientes corretamente.

O componente ListPatients agora renderiza corretamente o nome e subtítulo dos pacientes com email • phone.
