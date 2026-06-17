---
title: Padrão de Página · Dashboards
subtitle: Frontend Patterns · Pages
description: Blueprint da família de dashboards (visão geral, métricas, financeiro, relatórios, experiência) — layout, componentes e estado dos dados.
author: Frontend Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > [Pages](README.md) > Dashboards

# 📊 Padrão de Página: Dashboards

**As telas analíticas (`/dashboard`, `/metricas`, `/financeiro`, `/relatorios`, `/experiencia`) compartilham o mesmo esqueleto visual: `AppShell` + grade de `StatCard` + cartões de gráfico (ApexCharts). Documentar a família cobre todas.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Frontend Chapter

---

> 🔗 **Relacionados**: [Componentes de Gráfico](../global-components/ChartComponents.md) • [AppShell](../global-components/AppShell.md) • [Sistema de Densidade de UI](../../../ui-density-system.md) • [ApexCharts](../../../../55--tech-stack/apexcharts.md)

## 🧱 Esqueleto comum

```
AppShell (title-icon, title/subtitle, footerInfos, layoutDensity)
├── #header-actions
│   ├── <GlobalButton> "Atualizar" / "Gerar relatório" / "Exportar PDF"
│   └── alternador de densidade (normal/compact)
└── #body-content  (grid responsivo via useGrid/useGridCards)
    ├── Linha de <StatCard> (KPIs: receita, agendamentos, ticket, NPS, ...)
    └── Cartões de gráfico: <ChartCardLine> / <ChartCardArea> / <ChartCardBar> / <ChartCardDonut>
```

**Composables de layout compartilhados:** `useLayoutDensity`, `useDensityProvider`, `useGrid`, `useGridCards` (classes responsivas dos cards), `useAuthStore` (contexto/`business_id`), `useLookupsByType` (categorias).

**Componentes-chave:** `StatCard` (KPI com `value`/`format`/`delta`/`icon`/`variant`) e os `ChartCard*` (wrappers de ApexCharts — ver [ChartComponents](../global-components/ChartComponents.md)).

## 📋 As páginas da família

| Página | URL | Foco | Destaques |
| :--- | :--- | :--- | :--- |
| Visão Geral | `/dashboard` | KPIs gerais + tendência | `DashboardPage` (8 StatCards + `ChartCardLine`) |
| Visão Geral v2 | `/dashboard-v2` | Variante de layout | `DashboardV2Page` |
| Métricas | `/metricas` | Operação/agenda | `MetricsPage` (taxas de confirmação/no-show) |
| Financeiro | `/financeiro` | Receita/financeiro | `FinancialPage` (receita, ticket, margem) |
| Relatórios | `/relatorios` | Relatórios + export | `ReportsPage` (`ChartCardArea`/`Donut`, exportar PDF) |
| Experiência | `/experiencia` | NPS/feedback | `ExperiencePage` (NPS, feedbacks recentes) |

## ⚠️ Estado dos Dados

> [!WARNING]
> **As telas de dashboard ainda exibem valores estáticos no template** (`:value="530"`, feedbacks hardcoded). A fiação ao backend é o passo pendente do **frontend**.

**Backend já disponível:** existe um endpoint de métricas agregadas por tenant:

```
GET /api/v1/metrics/dashboard   (auth:sanctum)
→ { data: { revenue, sales_count, average_ticket, appointments,
            appointments_confirmed, appointments_no_show, active_patients, period } }
```

- Implementado por `App\Services\MetricsService::dashboardMetrics()` + `App\Http\Controllers\Api\MetricsController` (escopo `business_id`, mês corrente).
- Cobre métricas com fonte confiável (vendas + agendamentos). **NPS, taxa de conversão e origem de pacientes** dependem de modelagem adicional e ficam como próximos passos.

**Próximo passo (frontend):** criar `@modules/metrics` (query [TanStack Query](../tanstack-query.md) sobre o endpoint) e substituir os literais dos `StatCard`/`ChartCard*` pelos valores reais, com *loading/empty states*. Os botões "Atualizar"/"Gerar relatório" também precisam de handler conectado.

## ✅ Testes

Sem testes de componente dedicados para os dashboards (são, hoje, telas de apresentação). Ao conectar dados reais, adicionar testes seguindo [Frontend Test Patterns](../../tests-patterns/frontend-test-patterns.md).

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Frontend Chapter | Criação do blueprint da família + registro honesto do estado estático dos dados. |
