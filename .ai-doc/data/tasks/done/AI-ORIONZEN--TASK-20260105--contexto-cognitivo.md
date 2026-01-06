---
type: task
status: done
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
updated_at: 2026-01-06T18:12:00.000Z
epic_id: null
clickup_id: 868gxmmgp
clickup_url: https://app.clickup.com/t/868gxmmgp
---

# Conectar Contexto Cruzado & Recomendações Estratégicas

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Integrar docs, epics, tasks e código em um fluxo único, permitindo que cada entrega apresente impactos estratégicos e dependências de forma automática.

## Contexto
O agente possui visibilidade parcial de docs, tasks e epics, porém essas fontes não são correlacionadas durante a execução diária. Ao finalizar entregas, muitas vezes o roadmap e os stakeholders não recebem insights sobre impactos ou oportunidades. Precisamos definir um mapeamento automático de contexto, conectar referenciais (docs/epics/tasks) e garantir que cada resposta finalize com recomendações estratégicas.

## 🎯 Objetivo
Construir um “grafo de contexto” que consolide:
- estado atual (project-state, epics ativos, tarefas em progresso);
- referências de documentação e código relacionadas a cada entrega; e
- recomendações estratégicas geradas automaticamente no final das respostas.

Esse objetivo garante que toda entrega informe impactos e dependências de maneira padronizada.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/data/memory/project-state.json](../../data/memory/project-state.json) – Fonte da verdade sobre fase/sprint/epics ativos. Referenciado como `@.ai-doc/data/memory/project-state.json#L1-L80`.
- [.ai-doc/ai-modules/___epics/instruction.md](../../ai-modules/___epics/instruction.md) – Fluxos de criação e manutenção de epics (`@.ai-doc/ai-modules/___epics/instruction.md#L1-L120`).
- [.ai-doc/ai-modules/___tasks/instruction.md](../../ai-modules/___tasks/instruction.md) – Protocolo para mapear contexto dentro das tasks (`@.ai-doc/ai-modules/___tasks/instruction.md#L1-L126`).
- [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Guia técnico das entidades e padrões (`@docs/40--tech-manual/README.md#L1-L120`).

### 🔬 Análises Prévias
- *(Nenhuma análise prévia diretamente relacionada.)*

### 📋 Tasks Relacionadas
- `AI-ORIONZEN--TASK-20260105--autonomia-operacional.md` – Habilita execução autônoma dos fluxos necessários (`@.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--autonomia-operacional.md#L1-L140`).
- `AI-ORIONZEN--TASK-20260105--qualidade-proativa.md` – Complementa com sensores que alimentarão os insights estratégicos (`@.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--qualidade-proativa.md#L1-L120`).

### 💻 Arquivos de Código Principais
- `.ai-doc/data/memory/project-state.json` – arquivo a ser lido/atualizado durante o mapeamento.
- `.ai-doc/ai-modules/___responses/instruction.md` – precisa receber instruções sobre novos blocos de resposta.
- `.ai-doc/kernel/scripts/reports/analyze-project.js` – fonte para extrair relação entre artefatos.

## 📚 Contexto Herdado (Análise)
*(Vazio – não há análise migrada.)*

## ✅ Checklist / Passo a Passo
- [x] Definir modelo de "contexto cruzado" (docs, tasks, epics, código) e registrar na task.
- [x] Implementar mecanismo de busca/atualização que leia `project-state`, epics e tasks relacionadas automaticamente.
- [x] Atualizar templates de resposta/task para incluir bloco de recomendações estratégicas.
- [x] Demonstrar uso em uma entrega real com referências cruzadas documentadas.

## 🛠 Plano de Implementação
1. **Modelagem** – definir campos obrigatórios do grafo (artefato, tipo, relação, impacto) e registrar no README.
2. **Coleta** – criar script/rotina que leia `project-state`, epics e tasks para montar o grafo incrementalmente.
3. **Integração em respostas** – atualizar módulo ___responses para consumir esse grafo e renderizar recomendações.
4. **Piloto** – aplicar o modelo em uma task existente e registrar evidências para validação.

## 📏 Definição de Pronto (DoD)
- [x] Modelo documentado e versionado (seção “🧩 Modelo do Grafo de Contexto” + arquivo `.ai-doc/data/context/context-graph.json`).
- [x] Script/rotina descrita e implementada (`sync-graph.js` + alias `npm run ai:context:sync`).
- [x] Templates atualizados e sincronizados com rules das IDEs (formatter + templates referenciados em 2026-01-05).
- [x] Exemplo real anexado com recomendações estratégicas (`examples/context-graph-pilot.md` + bloco ativo nas respostas).

## 📢 Observações Finais
Essa frente depende das outras duas para ter dados confiáveis (autonomia para rodar fluxos e sensores de qualidade para nutrir insights). Planejar entregas coordenadas para evitar inconsistências.

## 📑 Evidências Recentes
- 2026-01-05 20:45 UTC — `npm run ai:context:sync` executado (14 nós / 13 arestas) após criação do alias em `package.json`.
- 2026-01-05 20:48 UTC — Templates `tpl--default.md`, `tpl--minimal.md` e `tpl--bugfix.md` atualizados com callout referenciando `.ai-doc/data/context/context-graph.json` e o comando `ai:context:sync`.
- 2026-01-05 20:50 UTC — Módulo ___responses instruído sobre o bloco automático na seção “📊 Contexto Cruzado Automatizado”.
- 2026-01-05 21:00 UTC — Resposta piloto gerada via formatter (`.ai-doc/data/examples/context-graph-pilot.md`) demonstrando o bloco “Contexto Cruzado & Recomendações” alimentado pelo grafo (grafo sincronizado com 15 nós / 14 arestas).
- 2026-01-06 18:10 UTC — Rodada final `npm run ai:context:sync` (16 nós / 15 arestas) registrada no `memory-log` e anexada ao comentário do ClickUp.

## 🧩 Modelo do Grafo de Contexto

- **Arquivo SSoT:** `.ai-doc/data/context/context-graph.json` (já versionado). Sempre gerado por `node .ai-doc/kernel/scripts/context/sync-graph.js`.
- **Atualização:** `sync-graph.js` lê `project-state.json`, tasks (`.ai-doc/data/tasks/*.md`) e referências anotadas com `@path#Lx-Ly` ou `frontmatter.links`. O comando oficial será `npm run ai:context:sync`.
- **Entidade base:** `ContextNode` `{ id, type, title, path, status, owner?, priority?, epic? }`.
- **Tipos suportados (atuais):** `project_state`, `sprint`, `epic`, `task`, `doc`, `code`. (Tudo fora das áreas conhecidas cai em `doc`).
- **Relações (ContextEdge):** `{ from, to, relation, impact }`, usando verbos como `pertence_a`, `guia`, `alinha_com`, `contribui_para`, `referencia`.
- **Fontes mínimas:**
  - `project-state.json` → nós `project_state` + `sprint`.
  - `active_epics` → nós `epic`.
  - Tasks (`status in_progress/done`) → nós `task` com owner/priority/epic.
  - Referências encontradas nos corpos/links → nós `doc/code`.
- **Consumo planejado:** módulo ___responses lê `context-graph.json` para montar o bloco “Recomendações Estratégicas”, destacando impactos em epics/sprint, dependências abertas e sensores/arquivos citados.
- **Exemplo real (recorte atual):**

```jsonc
{
  "generated_at": "2026-01-05T19:14:04.386Z",
  "nodes": [
    { "id": "project-state", "type": "project_state", "title": "Sistema Clínica", "status": "Wave 1 - AI-GAARA", "path": ".ai-doc/data/memory/project-state.json" },
    { "id": "project-sprint", "type": "sprint", "title": "Sprint 5", "status": "2026-01-04 → 2026-01-18", "goal": "Executar a Onda 1 (AI-GAARA) e normalizar o kernel após a auditoria" },
    { "id": "task-ai-orionzen-task-20260105-contexto-cognitivo", "type": "task", "path": ".ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--contexto-cognitivo.md", "status": "in_progress" },
    { "id": "ref-docs-40-tech-manual-readme-md", "type": "doc", "path": "docs/40--tech-manual/README.md" }
  ],
  "edges": [
    { "from": "project-sprint", "to": "project-state", "relation": "pertence_a", "impact": "Executar a Onda 1 (AI-GAARA) e normalizar o kernel após a auditoria" },
    { "from": "task-ai-orionzen-task-20260105-contexto-cognitivo", "to": "ref-docs-40-tech-manual-readme-md", "relation": "referencia", "impact": "Contexto cruzado" }
  ]
}
```

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada com mapeamento inicial de contexto cruzado. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para atender regras do lint. |
| 2026-01-05 | AI-ORIONZEN | Alias `ai:context:sync`, templates e instruções do módulo ___responses atualizados com o bloco automático. |
| 2026-01-06 | AI-ORIONZEN | DoD validado, sync final executado e evidências registradas (task pronta para arquivamento). |

## ✅ Entregas & Links
- Arquivo do grafo: `.ai-doc/data/context/context-graph.json` (gerado via `npm run ai:context:sync`).
- Script/alias: `.ai-doc/kernel/scripts/context/sync-graph.js` + `package.json` (`ai:context:sync`).
- Templates/formatter atualizados (`.ai-doc/ai-modules/___responses/templates/tpl--*.md`, `.ai-doc/kernel/scripts/responses/format.cjs`).
- Exemplo publicado: `.ai-doc/data/examples/context-graph-pilot.md`.
- Comentário e checklist sincronizados no ClickUp (`868gxmmgp`).
