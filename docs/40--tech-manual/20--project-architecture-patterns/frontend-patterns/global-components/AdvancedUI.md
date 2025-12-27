---
title: UI Avançada
subtitle: Componentes de Interface Específicos
description: Componentes de UI especializados como AvatarMenu, SearchBar e CountryFlag.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Advanced UI

# 🚀 UI Avançada

**Componentes de interface com lógicas específicas de negócio ou interações complexas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

## 1. 👤 AvatarMenu

O dropdown de perfil do usuário, geralmente localizado no canto superior direito (`HeaderBar`).

### Funcionalidades
*   Exibe foto (`AntAvatar`) e nome do usuário logado.
*   Menu dropdown com ações: "Meu Perfil", "Configurações", "Sair".
*   Trata automaticamente o logout via `useAuthStore`.

```vue
<AvatarMenu />
```

---

## 2. 🔔 NotificationBell

O ícone de "sininho" que gerencia notificações em tempo real.

### Funcionalidades
*   Badge com contador de não lidas.
*   Popover com lista das últimas notificações (`SystemNotification`).
*   Ações de "Marcar todas como lidas".
*   Integração com Echo/Pusher (se configurado) para updates live.

```vue
<NotificationBell />
```

---

## 3. 🔍 SearchBar

Barra de busca global ou contextual.

### Funcionalidades
*   Input com ícone de lupa.
*   Debounce automático (300ms) para evitar excesso de requisições.
*   Suporte a atalho de teclado (`Cmd+K` ou `/`).

```vue
<SearchBar 
  v-model="query" 
  placeholder="Buscar pacientes..." 
  @search="performSearch" 
/>
```

---

## 4. 🏳️ CountryFlag

Exibe a bandeira de um país baseada no código ISO (BR, US, PT).

*   Usado em seletores de idioma ou DDI de telefone.
*   SVG otimizado.

```vue
<CountryFlag country="br" size="sm" />
```

---

## 5. 🌐 LocaleSwitcher

Dropdown para troca de idioma do sistema (i18n). Persiste a escolha no LocalStorage ou User Preferences.
