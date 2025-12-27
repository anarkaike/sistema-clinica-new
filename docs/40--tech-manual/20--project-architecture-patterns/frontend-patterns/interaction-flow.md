---
title: Fluxo de Interação Híbrida
subtitle: Inertia + Async API Pattern
description: Padrão de interação onde Controllers servem Páginas e a UI consome API via JSON assíncrono.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > Fluxo de Interação

# ⚡ Fluxo de Interação Híbrida (Inertia + API)

![Status](https://img.shields.io/badge/Status-Mandatory-red)

**Este padrão define como o Frontend (Pages) deve se comunicar com o Backend (Controllers) para garantir uma experiência de usuário fluida e performática.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

## 📜 A Regra de Ouro

**O Controller entrega a Página. A Página consome a API.**

1.  **Initial Load (Síncrono)**: O Controller Laravel retorna apenas a view Inertia (`Inertia::render`).
2.  **Interaction (Assíncrono)**: Após o carregamento, **todas** as interações (buscas, salvamentos, filtros) ocorrem via requisições AJAX/Fetch (JSON) para a API.

---

## 🏗️ Responsabilidades

### Backend (Laravel Controller)
*   **Deve**: Retornar `Inertia::render('Pasta/Componente')`.
*   **Não Deve**: Processar lógica de negócio complexa no método `index` da view.
*   **Não Deve**: Retornar dados pesados na carga inicial (props) se eles puderem ser carregados via API (Lazy Loading).

### Frontend (Vue Page)
*   **Localização**: `resources/js/Pages/{Module}/{Component}.vue`
*   **Comunicação**: Usa as camadas padronizadas (`data/`, `domain/`, `catalog/`) para falar com o backend.
*   **Formato**: Espera respostas **JSON** para todas as ações subsequentes.

---

## 🎨 UI/UX Standards (Obrigatório)

Para garantir que o usuário nunca faça uma "chamada dupla" ou fique sem feedback:

### 1. Bloqueio de UI (Loading State)
*   **Regra**: Todo botão de ação (Salvar, Excluir, Confirmar) **DEVE** ser desabilitado ou mostrar estado de `loading` durante a requisição.
*   **Ferramenta**: Use a prop `isLoading` ou `isSubmitting` dos componentes `Button` ou `Form`.

### 2. Debounce em Inputs
*   **Regra**: Campos de busca ou filtros de texto **DEVEM** ter debounce (atraso) para evitar chamadas excessivas à API.
*   **Padrão**: 300ms a 500ms.
*   **Exemplo**:
    ```typescript
    import { useDebounce } from '@vueuse/core'
    const search = ref('')
    const debouncedSearch = useDebounce(search, 500)
    ```

### 3. Feedback Visual
*   **Sucesso**: Toast notification (`useNotification().success()`).
*   **Erro**: Toast notification (`useNotification().error()`) com mensagem amigável tratada pelo backend.

---

## 🔄 Fluxo Exemplo

1.  **Rota**: `/appointments`
2.  **Controller**: `AppointmentController@index` -> `return Inertia::render('Appointments/Index');`
3.  **Frontend**:
    *   Monta a página.
    *   `useQuery` (TanStack Query) chama `/api/v1/appointments` (JSON).
    *   Usuário clica em "Salvar".
    *   Botão fica `disabled`.
    *   `useMutation` envia POST para `/api/v1/appointments`.
    *   Sucesso -> Toast -> Botão libera.

---

## 🚫 Anti-Patterns (O que NÃO fazer)

*   ❌ Fazer submit de formulário nativo (Full Page Reload).
*   ❌ Retornar `redirect()->back()` com dados na sessão para interações complexas (prefira JSON response).
*   ❌ Deixar botões clicáveis enquanto a requisição está pendente.
