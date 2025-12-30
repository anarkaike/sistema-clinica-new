---
type: task-feature
title: Task 20251228 - Renomear rota Settings
subtitle: Configurações em português
description: Renomear o slug /settings para /configuracoes em rotas, frontend, testes e docs
author: AI-JIRAYA
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-rename-settings-route

# ✅ Task: 20251228 - Renomear rota Settings

**Substituir o slug /settings por /configuracoes no backend e frontend, atualizar testes e documentação, e manter uma rota redirecionando os bookmarks antigos sem quebrar integrações.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-JIRAYA
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square) <!-- Backlog, In Progress, Review, Done -->
> ![Prioridade](https://img.shields.io/badge/Prioridade-Média-yellow?style=flat-square) <!-- Low, Medium, High, Critical -->

---

> 🔗 **Relacionados**: [Análise Configurações](../../80--analyses-wip/AI-ATHENA--configuracoes-route-plan.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Atualmente o menu e diversas interações usam `/settings`, incluindo links de navegação rápida, page objects de testes e documentação. Manter o slug inglês gera inconsistência terminológica e ainda pode criar confusão para usuários que esperam o termo em português. 

Precisamos renomear com segurança, garantindo que o slug antigo continue funcionando via redirect.

> [!TIP]
> **Contexto de Negócio**: O usuário precisa de consistência terminológica em português para melhorar a experiência do usuário brasileiro e manter padronização com outros módulos do sistema.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] A rota `/configuracoes` está acessível e renderiza a página de configurações
- [ ] A rota `/settings` redireciona automaticamente para `/configuracoes`
- [ ] Menus e botões do frontend apontam para `/configuracoes`
- [ ] Testes Playwright e Vitest usam o novo slug
- [ ] Documentação atualizada reflete o novo slug
- [ ] Navegação manual confirma funcionamento correto

## 🛠 Plano de Implementação

### 1. Backend (Laravel)
- [ ] **Rotas**: Adicionar `Route::redirect('/settings', '/configuracoes')` no `routes/web.php`
- [ ] **Rotas**: Criar rota `Route::get('/configuracoes', ...)` apontando para `NewPages/Settings/SettingsPage`
- [ ] **Middleware**: Garantir que ambas as rotas usam `EnsureAuthenticated` middleware

### 2. Frontend (Vue.js + Inertia)
- [ ] **AppShell.vue**: Atualizar menu principal para usar `/configuracoes`
- [ ] **Componentes**: Procurar por `router.visit('/settings')` e atualizar
- [ ] **Page Objects**: Atualizar seletores de teste Playwright
- [ ] **Helpers**: Verificar funções utilitárias que referenciam o slug antigo

### 3. Testes e Documentação
- [ ] **Vitest**: Atualizar testes unitários que verificam navegação
- [ ] **Playwright**: Refatorar testes E2E para usar novo slug
- [ ] **Documentação**: Atualizar READMEs e guias que mencionam `/settings`
- [ ] **I18n**: Verificar se há chaves de tradução relacionadas

### 4. Validação Final
- [ ] Review de Código: Verificar todas as referências atualizadas
- [ ] Teste Manual: Navegar para `/settings` e `/configuracoes`
- [ ] Teste Automatizado: Executar suíte completa de testes

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> *   Risco de bookmarks quebrados se redirect não funcionar
> *   Possibilidade de links externos apontando para `/settings`

*   **Q**: Como lidar com usuários que têm `/settings` salvo em favoritos?
    *   **A**: O redirect resolverá automaticamente.

*   **Q**: E se houver links em documentação externa?
    *   **A**: Manter redirect indefinidamente para compatibilidade.

## 🔗 Referências

*   [Página de Configurações](../../resources/js/Pages/NewPages/Settings/SettingsPage.vue)
*   [Rotas Web](../../routes/web.php)
*   [AppShell Menu](../../resources/js/Layouts/AppShell.vue)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Dúvidas de implementação.
> *   **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**: Como deve funcionar.
> *   **[Padrões de Rota](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages.md)**: Convenções de slug em português.
