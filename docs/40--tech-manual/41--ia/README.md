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
> Novos playbooks devem seguir `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md` e referenciar tasks em `.ai-doc/data/tasks/`.

---

## 🔄 Rituais Principais

### 💓 Ativar / Desativar Corações (Personas)
| Situação | Passos |
| --- | --- |
| **Ativar coração em uma janela** | 1. Identifique a janela (`winds-1`, `cursor-1`, `trae-1`, etc.).<br>2. Rode o persona manager: <br>`node .ai-doc/kernel/scripts/system/persona-manager.js --window winds-1 --persona AI-JAY --dev "Junio Vitorino"`.<br>3. Execute `npm run ai:list-ids` e registre o painel “Conselho de Personas” na saudação inicial (ver workflow `heart-01-windsurf.md`). |
| **Conflito / lock preso** | 1. Libere a janela: `node .ai-doc/kernel/scripts/system/release-persona.js --window winds-1`.<br>2. Re-rodar o persona manager com a persona correta.<br>3. Validar `identities.json` com `node .ai-doc/kernel/scripts/system/validate-identities.js`. |
| **Desativar coração ao encerrar** | 1. Confirme que não há comandos em execução.<br>2. Rode `node .ai-doc/kernel/scripts/system/release-persona.js --window winds-1`.<br>3. Registre nota final na task ativa e atualize o dashboard/storytelling (detalhes nos workflows Heart). |
| **Referências** | - Workflow Heart-01: `.windsurf/workflows/heart-01-windsurf.md`.<br>- Manifesto de Orquestração: `.ai-doc/data/orchestration/manifesto.md`.<br>- Logs: `.ai-doc/data/identity/manager-log.md` e `.ai-doc/data/live-state/`. |

### 1. Ritual Automático (`npm run ai:auto-ritual`)
| Item | Descrição |
| --- | --- |
| **Comando padrão** | `npm run ai:auto-ritual -- --identity AI-INUYASHA --dev "Junio Vitorino" --ide Windsurf` |
| **Passos encadeados** | Queue (listar/processar) → Dashboard (`generate-dashboard.js`) → Lint docs (`lint-docs.js`) → Presence (`npm run ai:presence start ...`) → Memory-log (`log-event.cjs`) → Telemetria (`npm run ai:telemetry`) → Painel de Corações |
| **Scripts** | `.ai-doc/kernel/scripts/system/auto-ritual.js` (aceita `--skip-*`, `--identity`, `--dev`, `--ide`, `--task`) |
| **Evidências geradas** | `docs/99--metrics/dashboard.md`, `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/memory/memory-log.md`, `coffee-break` (quando há alertas) |
| **Quando rodar** | Pelo menos 1×/dia e sempre antes de handoff/importantes entregas |

> [!NOTE]
> Se alguma etapa falhar, o script registra alerta na queue (`.ai-doc/data/queue/inbox/`) e posta aviso no coffee-break, a menos que flags `--skip-alerts/--skip-queue-alert/--skip-coffee-alert` sejam usadas.

### 2. Auto-Loop (`npm run ai:auto`)
| Item | Descrição |
| --- | --- |
| **Objetivo** | Manter o agente em “modo autônomo” por um período (timer) ou até concluir uma task específica. |
| **Configuração** | `tool--sys-auto-loop.md` + workflow `.windsurf/workflows/ai-auto-loop.md` |
| **Parâmetros** | `--scope "timer 30m"` ou `--scope "until-task AI-123"` + `--source` (cli/workflow/chat) |
| **Estado** | `.ai-doc/data/live-state/auto-mode.json` armazena status (`active/inactive`, scope, until, source) |
| **Finalização** | Ao terminar, limpa o `auto-mode.json` e registra a execução no changelog automático |

> [!IMPORTANT]
> Durante o auto-loop, o agente precisa respeitar o modo auto-drive, evitando interrupções. O usuário pode interromper executando novamente o comando com `--scope stop` (ver tool).

### 3. Health / Self-Audit (`npm run ai:auto-ritual` + `npm run ai:self-audit`)
- O auto-ritual aciona `npm run ai:self-audit` (passo “Self Audit”) para validar presença de divergências (paths, lint, tasks).
- Resultados são publicados em `.ai-doc/data/reports/self-evolution/*.md` e, quando necessário, abrem tasks/alerts.

### 4. Telemetria e Presença
| Elemento | Local | Observações |
| --- | --- | --- |
| **Dashboard** | `node .ai-doc/kernel/scripts/reports/generate-dashboard.js` → `docs/99--metrics/dashboard.md` | Mostra tasks ativas, auto-consciência e alertas. |
| **Lint das Docs** | `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js` → `.ai-doc/data/reports/lint-report.md` (SSoT) | Publicado no espelho em `docs/99--metrics/lint-report.md`. |
| **Presence** | `npm run ai:presence start -- --identity ...` | Atualiza `.ai-doc/data/live-state/presence.json` e sinaliza quem está ativo. |
| **Memory Log** | `.ai-doc/kernel/scripts/memory/log-event.cjs` | Registra eventos no `.ai-doc/data/memory/memory-log.md`. |

---

## 📋 Checklist rápido antes de rodar rituais IA
1. `npm run ai:list-ids` para confirmar persona disponível.
2. Verificar `auto-mode.json` (não deixar sessões antigas ativas).
3. Executar o ritual desejado (`ai:auto-ritual` ou `ai:auto` com scope definido).
4. Revisar evidências em `docs/99--metrics/` e `.ai-doc/data/reports/`.
5. Registrar observações relevantes no coffee-break ou task em andamento.

---

## 🔗 Referências SSoT
- **Scripts**: `.ai-doc/kernel/scripts/system/auto-ritual.js`, `.ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs`, `.ai-doc/kernel/scripts/reports/generate-dashboard.js`
- **Tools**: `.ai-doc/ai-modules/___core/tools/tool--sys-gen-structure.md`, `.ai-doc/ai-modules/___core/tools/tool--sys-auto-loop.md`
- **Workflows**: `.windsurf/workflows/ai-auto-loop.md`, `.windsurf/workflows/go-task.md`
- **Relatórios**: `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/self-evolution/`, `docs/99--metrics/dashboard.md`

---

## 🤝 Convenções Locais
1. Use templates `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md`.
2. Sempre relacione o playbook com tasks/epics em `.ai-doc/data/tasks/`.
3. Quando uma automação evoluir para processo permanente, mova o guia definitivo para o diretório correspondente (ex.: arquitetura → `20--project-architecture-patterns`).

---
