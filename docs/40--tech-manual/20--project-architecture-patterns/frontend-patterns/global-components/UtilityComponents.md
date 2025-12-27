---
title: Componentes Utilitários
subtitle: Collapse, Tabs e Wrappers
description: Componentes funcionais para organização de conteúdo e interações genéricas.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Utility Components

# 🛠️ Componentes Utilitários

**Componentes focados em estrutura de conteúdo interativo e wrappers de bibliotecas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

## 1. 📂 Collapse

Componente para exibir conteúdo expansível (acordeão). Útil para FAQs, detalhes avançados ou logs.

### Uso
```vue
<Collapse title="Ver Detalhes Técnicos">
  <pre>{{ debugData }}</pre>
</Collapse>
```

### Props
| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `title` | `String` | - | O texto do cabeçalho clicável. |
| `defaultOpen` | `Boolean` | `false` | Se inicia aberto. |

---

## 2. 📑 Tabs (AntTabsWrap)

Wrapper para o sistema de abas. Permite organizar conteúdo em painéis alternáveis.

```vue
<AntTabsWrap v-model:activeKey="currentTab">
  <a-tab-pane key="general" tab="Geral">
    <GeneralForm />
  </a-tab-pane>
  <a-tab-pane key="security" tab="Segurança">
    <SecuritySettings />
  </a-tab-pane>
</AntTabsWrap>
```

---

## 4. 🎚️ ToggleSwitch

Switch simples estilizado com Tailwind (alternativa leve ao `a-switch` do Ant Design).

*   **Uso**: Preferível para toggles isolados que não precisam de label complexo ou integração com formulário (para formulários, use [`FieldToggle`](./ComplexFields.md)).
*   **Props**: `modelValue` (Boolean), `loading` (Boolean).

```vue
<ToggleSwitch 
  v-model="isEnabled" 
  :loading="isSaving" 
/>
```

---

## 5. 🔳 Wrappers Diversos

Para manter a consistência e isolamento, utilizamos wrappers para componentes do Ant Design:

*   **AntAvatar / AntAvatarGroup**: Para exibição de fotos de usuários.
*   **AntTagWrap**: Para tags coloridas e removíveis.
*   **AntCheckableTag**: Para filtros estilo "toggle".

> **Nota**: Sempre prefira usar os componentes wrappers em vez de importar `ant-design-vue` diretamente, para garantir que o estilo (Tailwind v4) seja aplicado corretamente sobre os estilos base.
