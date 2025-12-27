> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Guia UI Agentes

# 🤖 Guia de Estilização e Componentização para Agentes de IA

**Diretrizes obrigatórias para assistentes de IA gerarem interfaces consistentes e funcionais.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: Frontend Lead
>
> ![Status](https://img.shields.io/badge/Status-Mandatório-red?style=flat-square)
> ![Stack](https://img.shields.io/badge/Stack-Vue3_Tailwind_AntD-blue?style=flat-square)

---

> 🔗 **Relacionados**: [Guia de Adição de Entidades](../40--tech-manual/40--entities/00--getting-started.md) • [Manual Técnico](../40--tech-manual/README.md)
> 📑 **Índice**: [Princípios](#-princípios) • [Stack](#-stack-atual) • [Boas Práticas](#-boas-práticas) • [Proibições](#-proibições)

## 📐 Princípios Fundamentais

1.  **Tailwind First**: Use `Tailwind` para layout e espaçamentos (flex, grid, gap, m/p, w/h, responsivo).
2.  **Motor Único**: Use uma única biblioteca de componentes por tela/fluxo. Evite misturar “motores” (ex: AntD + Headless UI no mesmo form).
3.  **Wrappers**: Sempre encapsule componentes de bibliotecas em wrappers locais (`resources/js/components/ui/...`). Não use componentes crus da lib nas páginas, exceto primitivos acessíveis.
4.  **Estilização Externa**: Não estilize o *interior* dos componentes da biblioteca com utilitários Tailwind; personalize via tokens/tema da própria biblioteca (`ConfigProvider`).
5.  **Acessibilidade**: Mantenha a acessibilidade (foco, ARIA, estados) intrínseca da biblioteca escolhida.
6.  **Ferramentas**: Use o MCP `vue-mcp` para inspecionar e validar componentes Vue.

## 🛠 Stack Atual

*   **Framework**: Vue 3 + Inertia.js.
*   **CSS**: Tailwind v4 (`@import 'tailwindcss'` em `resources/css/app.css`).
*   **Componentes Ricos**: Ant Design Vue (registrado globalmente).
*   **Primitivos Acessíveis**: Headless UI (para Dropdowns, Dialogs customizados).
*   **Utilitários**: Flowbite plugin (apenas classes CSS, **sem JS**).

### Detalhes de Implementação

| Biblioteca | Uso Recomendado | Referência de Código |
| :--- | :--- | :--- |
| **Ant Design Vue** | Tabelas complexas, Forms, Tabs, Data Display. | `resources/js/app.js:17` |
| **Headless UI** | Menus customizados, Combobox, Dialogs leves. | `resources/js/components/ui/FilterDropdown.vue` |
| **Flowbite** | Apenas classes utilitárias. **PROIBIDO** usar atributos `data-*`. | `tailwind.config.js` |

## 🎨 Cores e Tema

*   **Governança**: Via tokens da biblioteca (`ConfigProvider` do AntD).
*   **Paleta**: `primary`, `success`, `warning`, `error`, `info`.
*   **Dark Mode**: Prefira variáveis CSS/tokens globais para alternância.
*   **Tailwind**: Use para backgrounds de seção e separadores externos.

## 📏 Espaçamentos e Layout

*   Utilize a escala padrão do Tailwind: `m-*`, `p-*`, `gap-*`, `space-*`, `rounded-*`, `shadow-*`.
*   Aplique Tailwind no **wrapper** do componente (`class` do container).
*   Padronize grids responsivos: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`.

## ✅ Boas Práticas

> [!TIP]
> **Consistência é chave**: Se uma tela usa Ant Design, toda a interação deve parecer Ant Design.

*   **Centralize o Tema**: Configure tokens globais e evite cores ad-hoc (`text-[#123456]`).
*   **Overrides Raros**: Evite `:deep(.ant-*)`. Se necessário, faça no wrapper do Design System e documente o motivo.
*   **Testes**: Crie testes (Vitest) mínimos ao introduzir novos componentes.

## 🚫 Proibições

> [!CAUTION]
> **Violações que quebram a UI ou a manutenção:**

1.  ❌ **Misturar Bibliotecas**: Não coloque um `Menu` do Headless UI dentro de um `a-dropdown` do AntD.
2.  ❌ **Invasão de Estilo**: Não force classes Tailwind dentro de props de estilo do AntD (ex: não tente sobrescrever `ant-btn-primary` com `bg-blue-500`).
3.  ❌ **Flowbite JS**: Não use atributos `data-*` do Flowbite que dependam do JS deles. O projeto não carrega o JS do Flowbite.

## 💻 Exemplos de Código

### Botão AntD (Correto - Wrapper)

```vue
<!-- resources/js/components/ui/Button.vue -->
<template>
  <a-button 
    :type="type" 
    :class="['ml-2', customClass]" 
    :size="size"
  >
    <slot />
  </a-button>
</template>
```

### Direcionalidade ("Na Frente")

> [!NOTE]
> **Convenção**: "Na frente" refere-se ao lado **direito** do elemento (leitura LTR).
> *   Ações Secundárias: Esquerda.
> *   Ações Primárias: Direita ("Na frente").

## 🤖 Procedimento para Agentes

Ao criar ou alterar telas, siga este checklist:

1.  [ ] Se não existir componente global local, selecionar a biblioteca de componentes adequada para o fluxo (AntD vs Headless) e criar o componente/wrapper que precisa.
2.  [ ] Usar Tailwind apenas para layout e posicionamento.
3.  [ ] Usar tokens da biblioteca para cores e temas, dark e light.
4.  [ ] Encapsular novos padrões em wrappers reutilizáveis sempre.
5.  [ ] Validar build e acessibilidade básica.
