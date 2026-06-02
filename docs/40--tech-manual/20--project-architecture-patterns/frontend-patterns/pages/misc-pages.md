---
title: Páginas Avulsas
subtitle: Frontend Patterns · Pages
description: Telas que não pertencem aos padrões de listagem/dashboard — perfil, showcase de UI, theme builder e a página de IAs.
author: Frontend Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > [Pages](README.md) > Avulsas

# 🧩 Páginas Avulsas

**Telas únicas que não seguem o padrão de listagem ([EntityIndexPage](entity-index-page.md)) nem a família de [dashboards](dashboard-pages.md).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Frontend Chapter

---

## 👤 Perfil — `/profile`

| Atributo | Valor |
| :--- | :--- |
| **Componente** | `Profile/Index` (`resources/js/Pages/Profile/Index.vue`) |
| **Layout** | `AppShell` + `Card`s |

Exibe dados do usuário autenticado e seu contexto: visão geral (último acesso, membro desde, plano atual, clínica atual), sessão e ações de atualização. Consome o `useAuthStore` para os dados de perfil/contexto multi-tenant.

## 🎨 Catálogo de Componentes — `/componentes`

| Atributo | Valor |
| :--- | :--- |
| **Componente** | `components/Componentes` (`resources/js/Pages/components/Componentes.vue`) |
| **Layout** | `AppShell` + `PageHeader` + `a-tabs` |

**Showcase do Design System** (não é tela de produto): abas demonstrando `buttons`, `modals`, `form`, `avatar`, `tabs`, `tagsBadges`, `notifications`, `collapse`. Cada aba é um componente em `resources/js/Pages/components/*Tab`. Útil como referência viva dos [Componentes Globais](../global-components/README.md).

## 🛠️ Theme Builder — `/theme-builder`

| Atributo | Valor |
| :--- | :--- |
| **Componente** | `ThemeBuilder/Index` (`resources/js/Pages/ThemeBuilder/Index.vue`) |
| **Escopo atual** | Demonstração de um dropdown de seleção editável (`FieldInput` + `a-button`) |

> [!NOTE]
> Apesar do nome, hoje a tela é um **demo pequeno** de um campo de seleção (adicionar itens), não um construtor de temas completo. Evoluir para edição real de tema (cores/`@theme` Tailwind) é um ponto de extensão.

## 🤖 IAs — `/ias`

| Atributo | Valor |
| :--- | :--- |
| **Componente** | `IasPage` (`resources/js/Pages/IasPage.vue`) |

> [!WARNING]
> **Stub não implementado.** O componente é apenas `<div />` com um texto solto de depuração (`"aaa Pode ver isso?"`) renderizado fora de qualquer elemento. **Ação recomendada (código):** remover o texto solto e substituir por um *empty state* adequado ou remover a rota até a tela existir.

## 📚 Documentos — `/documentos`

`Docs/Index` **não** é avulsa: usa o padrão `EntityIndexPage` (CRUD da entidade `Doc`, módulo `@modules/docs`). Ver **[EntityIndexPage](entity-index-page.md)**.

---

> 🔗 **Veja também**: [Inventário de Páginas](README.md#-inventário-de-páginas) • [EntityIndexPage](entity-index-page.md) • [Dashboards](dashboard-pages.md)
