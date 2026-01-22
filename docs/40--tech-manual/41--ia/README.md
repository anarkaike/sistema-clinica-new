# 🧠 41--ia · Inteligência Artificial no Projeto

> **Status**: Ativo · **Owner**: AI Chapter  
> **Escopo**: Playbooks de execução IA (assistentes, automações, governança e telemetria)

## 🎯 Visão Geral
Esta pasta consolida tudo o que é necessário para operar as automações de IA do Alpha Clinic. Aqui ficam:

1. **Rituais Operacionais** (auto-ritual, auto-loop, health loop, scheduler);
2. **Pipelines de telemetria** (dashboard, lint, coffee-break, memory-log);
3. **Guias de integração** (MCP, ClickUp, Laravel Boost, etc.).

Se você precisa rodar automações ou entender “como a IA mantém o sistema vivo”, comece por este arquivo.

## 📚 Conteúdo Atual
| Arquivo | Descrição |
| --- | --- |
| `README.md` | Visão geral + playbooks principais (este documento). |
| `AI-AUTO-RITUAL.md` *(draft)* | Playbook detalhado do comando `npm run ai:auto-ritual`. |
| `AUTO-LOOP.md` *(draft)* | Protocolo de execuções prolongadas. |

> [!TIP]
> Novos playbooks devem seguir `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md` e linkar tasks copiando o endereço via `npm run ai:tasks:view -- --status in-dev`.

---

## 🔄 Rituais Principais

### 💓 Ativar / Desativar Corações (Personas)
| Situação | Passos |
| --- | --- |
| **Ativar coração em uma janela** | 1. Identifique a janela (`winds-1`, `cursor-1`, `trae-1`, etc.).<br>2. Rode o workflow `.windsurf/workflows/ai-persona.md` para registrar a persona na janela.<br>3. Execute `npm run ai:list-ids` e registre o painel “Conselho de Personas” na saudação inicial (ver workflow `heart-01-windsurf.md`). |
| **Conflito / lock preso** | 1. Reaplique o workflow `.windsurf/workflows/ai-persona.md` para liberar/redefinir a janela.<br>2. Refaça o registro da persona desejada.<br>3. Valide o estado em `.ai-workspace/personas/README.md`. |
| **Desativar coração ao encerrar** | 1. Confirme que não há comandos em execução.<br>2. Rode o workflow `.windsurf/workflows/ai-persona.md` para liberar a janela.<br>3. Registre nota final na task ativa e atualize o dashboard/storytelling (detalhes nos workflows Heart). |
| **Referências** | - Workflow Heart-01: `.windsurf/workflows/heart-01-windsurf.md`.<br>- Manifesto de Orquestração: `.ai-workspace/orchestration/manifesto.md`.<br>- Logs: `.ai-workspace/memory/memory-log.md` e `.ai-workspace/analysis/active-state.json`. |

### 1. Ritual Automático (`npm run ai:auto-ritual`)
| Item | Descrição |
| --- | --- |
| **Comando padrão** | `npm run ai:auto-ritual -- --identity AI-INUYASHA --dev "Junio Vitorino" --ide Windsurf` |
| **Passos encadeados** | Queue (listar/processar) → Dashboard (`generate-dashboard.js`) → Lint docs (`lint-docs.js`) → Presence (`npm run ai:presence start ...`) → Memory-log (`log-event.cjs`) → Telemetria (`npm run ai:telemetry`) → Painel de Corações |
| **Scripts** | `npm run ai:auto-ritual` (aceita `--skip-*`, `--identity`, `--dev`, `--ide`, `--task`) |
| **Evidências geradas** | `docs/99--metrics/dashboard.md`, `.ai-workspace/analysis/lint-report.md`, `.ai-workspace/memory/memory-log.md`, `coffee-break` (quando há alertas) |
| **Quando rodar** | Pelo menos 1×/dia e sempre antes de handoff/importantes entregas |

> [!NOTE]
> Se alguma etapa falhar, o script registra alerta na queue (`.ai-workspace/queue/`) e posta aviso no coffee-break, a menos que flags `--skip-alerts/--skip-queue-alert/--skip-coffee-alert` sejam usadas.

### 2. Auto-Loop (`npm run ai:auto`)
| Item | Descrição |
| --- | --- |
| **Objetivo** | Manter o agente em “modo autônomo” por um período (timer) ou até concluir uma task específica. |
| **Configuração** | `tool--sys-auto-loop.md` + workflow `.windsurf/workflows/ai-auto-loop.md` |
| **Parâmetros** | `--scope "timer 30m"` ou `--scope "until-task AI-123"` + `--source` (cli/workflow/chat) |
| **Estado** | `.ai-workspace/analysis/auto-mode.json` armazena status (`active/inactive`, scope, until, source) |
| **Finalização** | Ao terminar, limpa o `auto-mode.json` e registra a execução no changelog automático |

> [!IMPORTANT]
> Durante o auto-loop, o agente precisa respeitar o modo auto-drive, evitando interrupções. O usuário pode interromper executando novamente o comando com `--scope stop` (ver tool).

### 3. Scheduler (Heart Loop + Watcher)
| Item | Descrição |
| --- | --- |
| **Objetivo** | Garantir que rituais sejam executados mesmo sem operador humano. |
| **Workflow** | `.windsurf/workflows/heart-01-windsurf.md` + `npm run ai:scheduler`. |
| **Passos** | 1. Verifica se há `auto-mode` ativo.<br>2. Agenda `ai:auto-ritual`/`ai:auto` conforme janelas registradas.<br>3. Atualiza `.ai-workspace/orchestration/schedule-log.md`. |
| **Alertas** | Falhas são logadas em `.ai-workspace/queue/` e notificadas no coffee-break. |

### 4. Health / Self-Audit (`npm run ai:auto-ritual` + `npm run ai:self-audit`)
- O auto-ritual aciona `npm run ai:self-audit` (passo “Self Audit”) para validar divergências (paths, lint, tasks).
- Resultados são publicados em `.ai-workspace/analysis/self-evolution/*.md` e, quando necessário, geram novas tasks (`.ai-workspace/tasks/AI-*.md`) ou alertas.
- Para execuções isoladas, rode `npm run ai:self-audit -- --scope docs` ou `--scope tasks` (ver instruções no módulo ___analysis).

### 5. Telemetria e Presença
| Elemento | Local | Observações |
| --- | --- | --- |
| **Dashboard** | `npm run ai:dashboard` → `docs/99--metrics/dashboard.md` | Mostra tasks ativas, auto-consciência e alertas. |
| **Lint das Docs** | `npm run ai:lint` → `.ai-workspace/analysis/lint-report.md` (SSoT) | Publicado no espelho em `docs/99--metrics/lint-report.md`. |
| **Presence** | `npm run ai:presence start -- --identity ...` | Atualiza `.ai-workspace/analysis/presence.json` e sinaliza quem está ativo. |
| **Memory Log** | `npm run ai:auto-ritual` | Registra eventos em `.ai-workspace/memory/memory-log.md` (ex.: health snapshots, auto-rituals, testes). |
| **Coffee-Break** | `npm run ai:coffee-post` | Feed em `.ai-workspace/coffee-break/timeline.json`; usado para comunicados rápidos. |

### 6. Sensores Automatizados + Checklist ClickUp

| Item | Descrição |
| --- | --- |
| **Comando base** | `npm run ai:sensors -- <slug> --bundle=<bundle> --run --clickup-task=<ID>` |
| **Flags principais** |<ul><li>`--clickup-task=<ID>` → publica o checklist de sensores diretamente no card ClickUp indicado.</li><li>`--attachments=<paths>` → anexa relatórios (lint, dashboard, insights) gerados pelo bundle.</li><li>`--coffee-agent`, `--coffee-mood`, `--coffee-message`, `--coffee-focus`, `--coffee-task`, `--coffee-links` → parametrizam o `ai:coffee-post` automático (sem prompts).</li></ul> |
| **Checklist automático** | Após gravar `.ai-workspace/analysis/last-sensors.json`, o script `publish-clickup-checklist.mjs` roda e comenta o checklist completo no ClickUp, anexando os arquivos listados em `--attachments`. |
| **Bundles prontos** | `docs_bundle`, `insights_bundle`, `observability_bundle` (vide `sensors-matrix.json`). |
| **Evidências** | `lint-report.md`, `dashboard-report.md`, `analysis/insights/events/DATE-clickup.json`, `analysis/insights/events/DATE-logs.json`. |

> [!TIP]
> Exemplo usado na Integração Viva (task `868gxmqgt`):  
> ```bash
> npm run ai:sensors -- integration_external --bundle insights_bundle --run \
>   --clickup-task=868gxmqgt \
>   --attachments=.ai-workspace/analysis/lint-report.md,.ai-workspace/analysis/dashboard-report.md,.ai-workspace/analysis/insights/events/20260107-clickup.json,.ai-workspace/analysis/insights/events/20260107-logs.json \
>   --coffee-agent=AI-INUYASHA \
>   --coffee-message="Bundle integration_external executado: lint + dashboard + insights sync." \
>   --coffee-focus="Integração MCP" \
>   --coffee-task=AI-ORIONZEN--TASK-20260106--integracao-viva-mcp-clickup.md
> ```

---

## 🧰 CLI & Parâmetros Importantes
| Comando | Uso | Parâmetros chave |
| --- | --- | --- |
| `npm run ai:auto-ritual` | Roda o health loop completo. | `--identity`, `--dev`, `--ide`, `--task`, `--skip-queue`, `--skip-dashboard`, `--skip-lint`, `--skip-presence`, `--skip-memory-log`, `--skip-coffee-alert`. |
| `npm run ai:auto -- --scope "timer 30m"` | Entra em auto-loop por tempo determinado. | `--scope`, `--source`, `--identity`, `--dev`. |
| `npm run ai:scheduler` | Aciona agendador dos corações (experimentos). | `--window winds-1`, `--persona AI-INUYASHA`, `--dry-run`. |
| `npm run ai:health` / `npm run ai:dashboard` | Gera relatórios específicos. | `--mode test|prod` (herdado do generate-docs). |
| `npm run ai:insights:add-event -- --source manual ...` | Registra insights em `.ai-workspace/analysis/insights/events/*.json`. | `--source`, `--type`, `--severity`, `--message`. |
| `npm run ai:clickup:list -- --search=insights --status="in development"` | Lista tasks do ClickUp usando o client MCP/REST. | `--search`, `--status`, `--tag`, `--limit`, `--list`. |

> [!TIP]
> Sempre valide `package.json` para ver a lista completa de scripts `ai:*` e mantenha-os sincronizados com este capítulo.

---

## 🌐 Integrações MCP / ClickUp / Laravel Boost
| Integração | Comando / Tool | Evidências |
| --- | --- | --- |
| **ClickUp** | `node_modules/ai-agent-ide-context-sync/modules/integrations/mcp/instruction.md` + `clickup` MCP server. Use `npm run ai:clickup-sync` para atualizar checklists/arquivos diretamente. | `.ai-workspace/analysis/clickup/*.json` guardam cache de tasks. |
| **Laravel Boost** | MCP `laravel-boost` para inspeção do app, logs e health checks. | Logs em `.ai-workspace/analysis/boost/`. |
| **Docs Health** | `npm run ai:docs:health` + `npm run ai:fix-warnings` | Relatórios em `.ai-workspace/analysis/docs-health.{json,md}`. |
| **Insight Watcher** | `npm run ai:insights:watch` | Consolida em `.ai-workspace/analysis/insights/insights.json`. |

Quando abrir/fechar tasks no ClickUp, registre os mesmos links aqui e no memory-log para manter o SSoT alinhado.

---

## 🧭 Mapa de Contexto & Evidências
- 📄 **Tasks relacionadas**:  
  - `AI-ORIONZEN--TASK-20260106--docs-ia-playbook.md` (esta doc).  
  - `AI-ORIONZEN--TASK-20260106--docs-generator-hardening.md` – garante build confiável.  
  - `AI-ORIONZEN--TASK-20260106--integracao-viva-mcp-clickup.md` – integrações vivas.  
  - `AI-ORIONZEN--TASK-20260106--orquestracao-coracoes.md` – estado dos corações/personas.
- 📊 **Relatórios (2026-01-07)**:
  - Lint Report: `.ai-workspace/analysis/lint-report.md` → ✅ 0 erros, 0 avisos
  - Dashboard: `docs/99--metrics/dashboard.md`
  - Memory Log: `.ai-workspace/memory/memory-log.md`
  - Coffee-Break: `.ai-workspace/coffee-break/timeline.json`
- 🗺️ **Análises**: `.ai-workspace/analysis/AI-JAY--ANALYSIS-20260106-bounded-contexts.md`, `AI-OrionZen--PLAN-20251229-bootstrap.md`.

---

## 📋 Checklist rápido antes de rodar rituais IA
1. `npm run ai:list-ids` para confirmar persona disponível.
2. Verificar `auto-mode.json` (não deixar sessões antigas ativas).
3. Executar o ritual desejado (`ai:auto-ritual` ou `ai:auto` com scope definido).
4. Revisar evidências em `docs/99--metrics/` e `.ai-workspace/analysis/`.
5. Registrar observações relevantes no coffee-break ou task em andamento.

---

## 🔗 Referências SSoT
- **Scripts**: `npm run ai:auto-ritual`, `npm run ai:dashboard`, `npm run ai:scheduler`, `npm run ai:update-rules`
- **Tools**: `node_modules/ai-agent-ide-context-sync/modules/core/tools/tool--sys-gen-structure.md`, `node_modules/ai-agent-ide-context-sync/modules/core/tools/tool--sys-auto-loop.md`, `node_modules/ai-agent-ide-context-sync/modules/core/tools/tool--sys-autoconfig.md`
- **Workflows**: `.windsurf/workflows/ai-auto-loop.md`, `.windsurf/workflows/go-task.md`, `.windsurf/workflows/heart-01-windsurf.md`
- **Relatórios**: `.ai-workspace/analysis/lint-report.md`, `.ai-workspace/analysis/self-evolution/`, `.ai-workspace/analysis/docs-health.md`, `docs/99--metrics/dashboard.md`

---

## 🤝 Convenções Locais
1. Use templates `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md`.
2. Sempre relacione o playbook com tasks/epics em `.ai-workspace/tasks/`.
3. Quando uma automação evoluir para processo permanente, mova o guia definitivo para o diretório correspondente (ex.: arquitetura → `20--project-architecture-patterns`).

---
