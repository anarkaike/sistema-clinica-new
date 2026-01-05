---
title: ApexCharts
subtitle: Versão 3.0
description: Gráficos modernos, interativos e responsivos.
author: Time Alpha Clinic
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [ApexCharts]

# 🛠️ ApexCharts

**Visualização de dados bonita e funcional para nossos Dashboards.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 3.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Dashboards precisam ser rápidos de carregar e fáceis de entender.

### Alternativas Consideradas
*   **Chart.js**: Clássico, canvas-based. Bom, mas a API de configuração é verbosa e menos declarativa que o ApexCharts.
*   **D3.js**: Poder infinito, complexidade infinita. Curva de aprendizado muito alta para gráficos de negócios padrão (barra, linha, pizza).
*   **ECharts**: Muito poderoso (Baidu), mas documentação as vezes confusa. ApexCharts é mais "Developer Friendly".

### 🏆 Por que escolhemos ApexCharts?
1.  **Wrapper Vue**: O `vue3-apexcharts` funciona perfeitamente com a reatividade. Mudou os dados -> Gráfico anima e atualiza.
2.  **SVG**: Renderiza em SVG (não Canvas), o que garante nitidez em qualquer resolução e acessibilidade melhor.
3.  **Interatividade**: Tooltips, Zoom e Exportação (PNG/CSV) vêm prontos.

---

## 🏗️ Implementação no Projeto

Usado na Dashboard Principal e Relatórios Financeiros.

### 📂 Estrutura de Arquivos

```text
resources/js/Components/Charts/
├── BarChart.vue    # Wrapper configurado
├── DonutChart.vue  # Wrapper configurado
```

### 🧩 Padrões Adotados
*   **Lazy Loading**: Gráficos são pesados. Usamos `defineAsyncComponent` para carregá-los apenas quando estão visíveis na tela.
*   **Dark Mode**: Configuramos os temas do ApexCharts para reagirem automaticamente à mudança de tema do sistema.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Renderizar milhares de pontos de dados sem travar o navegador.
> **Solução**: O ApexCharts lida bem até certo ponto. Para datasets gigantes, implementamos agregação no Backend (SQL Group By) antes de enviar para o front.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://apexcharts.com/docs/vue-charts/)

### 📘 Documentação Interna Relacionada
*   [Guia de UI](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md)
