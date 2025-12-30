---
title: Roadmap Macro do Alpha Clinic
description: Conecta visão estratégica às entregas em andamento, guiando a navegação entre roadmap macro e tasks vivas.
source_docs:
  - docs/10--tasks/README.md#18-26
  - README.md#25-70
tags:
  - project
  - roadmap
  - governance
tokens_est: 540
last_updated: 2025-12-29 01:37
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: planejamento de sprints, priorização de bugs/features, handoffs entre squads ou agentes.
- Inputs principais: visão SaaS multi-tenant descrita no README e ponte para `docs/10--tasks/33--in-dev/`.
- Saídas/resultados: decisão objetiva sobre o que construir agora, com rastro no roadmap e na pasta de tasks.

## 📚 Contexto Essencial
O README raiz define o propósito do Alpha Clinic como referência de arquitetura Laravel multi-tenant, enfatizando pilares como Service Layer, modularidade frontend e operações orientadas a KPIs (SLA, no-show, MTTR).@README.md#25-70 Esse panorama fornece o “porquê” das iniciativas.

O documento `docs/10--tasks/README.md` atua como ponte entre a visão macro e a execução diária: ele aponta o Roadmap macro (linkado ao índice `00--intro/README.md`) e instrui agentes a priorizarem `33--in-dev` sempre que iniciarem uma sessão.@docs/10--tasks/README.md#18-26 Assim, o ciclo correto é: **Visão (README) → Roadmap (00--intro) → Tasks (33--in-dev)**.

No roadmap, cada módulo deve responder como acelera a visão SaaS (isolamento multi-tenant, modularidade Vue/Inertia, automação IA). Sempre que abrimos uma nova task ou plano, devemos relacioná-la explícita e textualmente ao objetivo macro e registrar o progresso no Break Room para manter o time sincronizado.

## 🔐 Regras & Convenções
- Nenhuma task entra em `33--in-dev` sem estar alinhada a um objetivo do roadmap ou a um KPI explícito (SLA, no-show, MTTR).
- Toda mudança relevante exige referência cruzada: plano em `80--analyses-wip/`, task em `33--in-dev/`, nota no Break Room e atualização na identidade.
- Quando não houver task ativa em `33--in-dev`, o agente deve consultar `55--new` ou o usuário para gerar uma nova entrada seguindo os templates oficiais, sempre mencionando o slot do roadmap atendido.

## 🧪 Casos & Exemplos
```text
Exemplo de criação de task alinhada ao roadmap:
1. Revisar README + roadmap para identificar lacuna (ex.: estabilizar testes multi-tenant).
2. Criar task em 33--in-dev usando template, citando KPI (MTTR de incidentes).
3. Abrir plano em 80--analyses-wip detalhando subtarefas e critérios de teste.
4. Logar início no Break Room e atualizar identidade para manter rastro.
```

## 🔗 Referências
- @README.md#25-70 — Objetivo macro e diferenciais técnicos.
- @docs/10--tasks/README.md#18-26 — Fluxo Roadmap → 33--in-dev e instrução para agentes.

## ✅ Checklist Rápido
- [ ] A iniciativa está claramente vinculada a um KPI ou pilar do README?
- [ ] Há task/pano correspondentes em `33--in-dev` e `80--analyses-wip`?
- [ ] O Break Room e a identidade foram atualizados ao iniciar/completar o item?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

