---
title: Ant Design Vue
subtitle: Versão 4.2
description: Biblioteca de componentes UI de nível empresarial.
author: Time Alpha Clinic
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Ant Design Vue]

# 🛠️ Ant Design Vue

**Nossa biblioteca de componentes base para interfaces administrativas complexas.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 4.2
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Para sistemas administrativos (Dashboards, Tabelas de Dados, Formulários Complexos), construir tudo do zero com Tailwind é improdutivo. Precisamos de componentes prontos e robustos.

### Alternativas Consideradas
*   **Vuetify**: Muito atrelado ao Material Design (Google), que nem sempre gostamos. E é pesado.
*   **PrimeVue**: Excelente, mas o Ant Design oferece uma estética mais "Enterprise/SaaS" clean que preferimos.
*   **Shadcn-vue**: Moderno e leve, mas o Ant Design ainda vence em densidade de features para tabelas e forms complexos "out of the box".

### 🏆 Por que escolhemos Ant Design Vue?
1.  **Riqueza de Componentes**: DataPickers, Uploaders, Trees, Tabelas com sort/filter... tudo pronto.
2.  **Consistência**: Segue uma linguagem de design coesa.
3.  **Customizável**: Com a v4, o uso de Design Tokens (CSS Variables) facilitou a adaptação ao nosso branding.

---

## 🏗️ Implementação no Projeto

**IMPORTANTE**: Não usamos o Ant Design "cru" nas páginas. Usamos Wrappers.

### 📂 Estrutura de Arquivos

```text
resources/js/Components/ui/ # Nossos Wrappers
├── AppModal.vue            # Wrapper do a-modal
├── FieldInput.vue          # Wrapper do a-input
└── AppTable.vue            # Wrapper do a-table
```

### 🧩 Padrões Adotados
*   **Wrappers**: Sempre encapsulamos componentes do AntD para padronizar comportamentos (ex: tratamento de erros de validação automáticos nos Inputs).
*   **Tree Shaking**: Importamos apenas o necessário para não inchar o bundle final.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Estilizar/Sobrescrever o CSS do Ant Design.
> **Solução**: Evitamos lutar contra o framework. Usamos o `ConfigProvider` para alterar tokens de design (cores, bordas) globalmente, em vez de CSS hacks.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://antdv.com/components/overview)

### 📘 Documentação Interna Relacionada
*   [Guia de Componentes UI](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md)
