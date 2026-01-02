---
type: task-feature
title: AI-NARUTO - Task 20251228 - Users E2E Tests
subtitle: Cobertura Playwright para jornadas CRUD de usuários
description: Garantir que o módulo de usuários tenha jornadas E2E confiáveis (listar, criar, editar, excluir) com dados realistas e documentação sincronizada.
author: AI-NARUTO
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > AI-NARUTO - Task 20251228 - Users E2E Tests

# ✅ Task: Users E2E - Jornadas CRUD completas

**Adicionar e estabilizar os testes Playwright que cobrem os fluxos críticos do módulo de usuários (listar, criar, editar e excluir) garantindo limpeza de dados e documentação viva.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-NARUTO  
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)  
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Plano AI-NARUTO backlog sweep](../../analysis/AI-NARUTO--PLAN-20251229-backlog-sweep.md) • [Users Page Pattern](../../docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)

## 📌 Descrição Detalhada

Precisamos consolidar a cobertura Playwright do módulo de usuários validando o comportamento real em produção: autenticação via dashboard, abertura do modal de criação, edição inline via cards e exclusão com confirmação. Hoje existem specs iniciais (`tests/playwright/users/users-crud.spec.ts`), mas ainda faltam:

* Garantir que os fluxos usem dados fabricados com limpeza automática (`createTestCleanup`, helpers Laravel).
* Expandir asserts para mensagens, estados de loading e consistência visual (cards x tabela).
* Documentar dependências (seeders, roles) e atualizar identidade/task com o progresso.

## 🎯 Objetivos / Acceptance Criteria

- [ ] Listagem: garantir renderização consistente da página e componentes principais (cards/lista, filtro, botões de ação).
- [ ] Criação: testar criação completa via modal, com seleção de role e validação de mensagens.
- [ ] Edição: validar atualização de nome/role preservando demais campos e exibindo feedback.
- [ ] Exclusão: garantir popover de confirmação, remoção visual e limpeza no banco.
- [ ] Observabilidade: adicionar logs/diagnósticos úteis + documentação dos comandos e evidências (task + identidade).
- [ ] Cobertura Viva: registrar quaisquer gaps ou regressões em docs/40--tech-manual quando encontrados.

## 🛠 Plano de Implementação

1. **Diagnóstico atual**
   - [ ] Rodar `npm run test:e2e -- users-crud` e coletar falhas/tempos.
   - [ ] Revisar `tests/playwright/users/users-crud.spec.ts` e objetos de página para identificar gaps.
2. **Criação & Edição**
   - [ ] Ajustar factories/helpers para roles e cleanup garantido.
   - [ ] Expandir asserts (mensagens, contadores, dados sensíveis) e garantir seleção de role no modal.
3. **Exclusão & Listagem**
   - [ ] Adicionar verificações de estado vazio, remoção visual e responses 2xx.
   - [ ] Cobrir pesquisa/filtro para evitar falsos positivos.
4. **Documentação & Evidências**
   - [ ] Registrar comandos rodados + resultados (logs anexos).
   - [ ] Atualizar identidade (`.ai-doc/ids/AI-NARUTO.md`) com progresso diário.
   - [ ] Abrir follow-ups se gaps estruturais forem encontrados.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Dependência de roles/permissions pode exigir seeds específicos; confirmar com `TestDataFactory`.
> * Ambiente local precisa de `.env.testing` configurado para Playwright / Laravel Octane.

Perguntas abertas:
1. Devemos validar integrações com notificações (toast) ou apenas estado do card? _(aguardando orientação)_.
2. Precisamos cobrir fluxos de reset de senha dentro desta task? _(fora de escopo até nova decisão)_.

## 🔗 Referências

* `tests/playwright/users/users-crud.spec.ts`
* `tests/playwright/page-objects/UsersPage.ts`
* `tests/playwright/utils/index.ts`
* `docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md`

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-30 | 1.0.0 | AI-NARUTO | Restauração da task e detalhamento da implementação Playwright. |
