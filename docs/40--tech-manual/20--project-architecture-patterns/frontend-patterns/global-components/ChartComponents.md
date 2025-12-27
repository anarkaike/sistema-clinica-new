---
title: Componentes de Gráfico
subtitle: Visualização de Dados
description: Guia de uso dos wrappers de gráficos (ApexCharts) para dashboards.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Charts

# 📊 Componentes de Gráfico (Charts)

**Coleção de componentes wrapper para a biblioteca ApexCharts, padronizados com o tema do sistema.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Estável-success?style=flat-square)

---

## 📝 Visão Geral

Em vez de usar o `vue3-apexcharts` diretamente e reconfigurar cores, fontes e tooltips em cada página, usamos wrappers (`ChartCard*.vue`) que já encapsulam:
*   🎨 **Tema**: Cores consistentes com o Design System (Tailwind v4).
*   📱 **Responsividade**: Ajustes automáticos de altura/largura.
*   🏷️ **Card Wrapper**: Já vem dentro de um `<Card>` com título e ações opcionais.

---

## 1. 📈 ChartCardLine (Linha/Área)

Ideal para tendências temporais (evolução de receita, novos pacientes).

### Exemplo
```vue
<ChartCardLine
  title="Evolução de Receita"
  :series="[{ name: 'Receita', data: [30, 40, 35, 50, 49, 60] }]"
  :categories="['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']"
  color="primary"
/>
```

### Variantes
*   **`ChartCardArea`**: Preenchimento abaixo da linha (bom para volumes).
*   **`ChartCardMixed`**: Combina barras e linhas (ex: Receita vs Meta).

---

## 2. 📊 ChartCardBar (Barras)

Para comparações categóricas (faturamento por convênio, atendimentos por médico).

### Exemplo
```vue
<ChartCardBar
  title="Atendimentos por Médico"
  :series="[{ name: 'Consultas', data: [120, 80, 45] }]"
  :categories="['Dr. House', 'Dra. Grey', 'Dr. Strange']"
  horizontal
/>
```

### Props Importantes
*   `horizontal`: Inverte os eixos (bom para nomes longos de categoria).
*   `stacked`: Empilha as séries (bom para composição).

---

## 3. 🍩 ChartCardDonut (Rosca/Pizza)

Para visualizar proporções (distribuição de gênero, status de agendamentos).

### Exemplo
```vue
<ChartCardDonut
  title="Status dos Agendamentos"
  :series="[44, 55, 13]"
  :labels="['Confirmado', 'Pendente', 'Cancelado']"
  :colors="['#10B981', '#F59E0B', '#EF4444']"
/>
```

---

## 4. 📉 Outros Tipos

*   **`ChartCardBubble`**: Gráfico de bolhas (3 variáveis).
*   **`ChartCardHeatmap`**: Mapa de calor (bom para ocupação de agenda por dia/hora).
*   **`ChartCardRadar`**: Gráfico de radar (bom para avaliação de competências).
*   **`ChartCardTreemap`**: Mapa de árvore (hierarquia).

---

## ⚙️ Props Comuns

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `title` | `String` | `''` | Título do Card. |
| `series` | `Array` | `[]` | Dados do gráfico (formato ApexCharts). |
| `height` | `Number` | `350` | Altura do gráfico em pixels. |
| `loading` | `Boolean` | `false` | Exibe skeleton loader. |
| `empty` | `Boolean` | `false` | Exibe EmptyState se não houver dados. |

---

## 🧩 LegendPills

Componente auxiliar usado internamente (ou externamente) para exibir legendas customizadas fora do canvas do gráfico.

```vue
<LegendPills :items="[{ label: 'Homens', color: 'blue' }, { label: 'Mulheres', color: 'pink' }]" />
```
