---
title: Páginas Frontend
subtitle: Frontend Patterns · Pages
description: Documenta páginas/telas específicas do módulo frontend (layout, dados, testes).
author: Frontend Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > Pages

# 🧭 Frontend Patterns · Pages

**Coleção de guias que descrevem telas/páginas chave do Alpha Clinic (layout, fluxo de dados, componentes e testes).**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Frontend Chapter

---

## 🎯 Visão Geral

Enquanto `frontend-patterns` explica os padrões arquiteturais gerais, esta subpasta mergulha em páginas específicas (Users, Dashboard, Agenda etc.). Cada arquivo deve responder: quais componentes usa, quais stores/queries alimentam o layout, e como validamos via testes.

> [!TIP]
> Sempre linke a task/epic relacionada (via `/go-task`) e mantenha screenshots ou referências aos componentes globais.

## 📑 Conteúdo

- **[`users-page.md`](./users-page.md)**: Blueprint completo da página de usuários (UI, catálogo, testes).
- _(adicione novas páginas conforme criado no produto)._

## 🤝 Convenções Locais

1. Use o template `tmp--global--doc-user-guide.md` adaptado ao contexto técnico (pode mesclar com `tmp--global--doc-tech-pattern.md`).
2. Inclua seções para **Layout/Componentes**, **Fluxo de Dados**, **Permissões**, **Testes**.
3. Referencie arquivos reais (`resources/js/Pages/...`, `tests/Feature/...`, `tests/Playwright/...`).

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Frontend Patterns (raiz)](../README.md)**: Padrões gerais (catálogo, estrutura de módulos, UI Guidelines).
> *   **[Catálogo de Componentes Globais](../global-components/README.md)**.
> *   **[Workflow `/ai-tpl-default`](../../../../../.windsurf/workflows/ai-tpl-default.md)** para escrever novos guias de página.
