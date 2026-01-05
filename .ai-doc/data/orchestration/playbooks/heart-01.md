---
heart_id: Heart-01
persona: AI-JAY
window: winds-1
cadence: "Contínua (sessões interativas)"
ritual: auto-ritual + auto-mode-service
status: ativo
---

# 🫀 Playbook — Heart-01 · Windsurf · AI-JAY

## 1. 📡 Missão
Orquestrar sessões interativas em Windsurf garantindo que queue, dashboard, lint e presença sejam mantidos em sincronia durante o ciclo da sprint.

## 2. ✅ Pré-condições
- Persona AI-JAY registrada e disponível (`identities.json`).
- Janela `winds-1` liberada (sem locks antigos).
- Ambiente `composer dev` e scripts `ai:auto-ritual`, `ai:auto` acessíveis.
- Token ClickUp válido (para dashboards) e `.env` carregado.

## 3. 🔁 Cadência
| Frequência | Gatilho | Ação |
| --- | --- | --- |
| Diário | Início do dia | `npm run ai:auto-ritual` |
| Contínuo | Durante sessões | `npm run ai:auto:service` (timer 10s) |
| Sob demanda | Queue > 3 itens | Rodar auto-ritual + review da queue |

## 4. 🧭 Fluxo Operacional
1. **Lock & Presence**
   - `npm run ai:sessions -- lock --window winds-1 --persona AI-JAY`
   - `npm run ai:presence -- start --identity AI-JAY --dev "Junio Vitorino" --ide Windsurf`
2. **Watch Timer (se aplicável)**
   - `npm run ai:auto:service`
   - Verificar logs (`tail -f .ai-doc/logs/auto-mode-service.log`, se configurado)
3. **Ritual Base**
   - `npm run ai:auto-ritual -- --identity AI-JAY --dev "Junio Vitorino" --ide Windsurf`
4. **Telemetria**
   - Atualizar `.ai-doc/data/orchestration/dashboard.md` (script abaixo)
   - Conferir `docs/99--metrics/dashboard.md`
5. **Unlock**
   - `npm run ai:sessions -- unlock --window winds-1`

## 5. 🧪 Telemetria & Logs
| Fonte | Arquivo | Métrica |
| --- | --- | --- |
| auto-mode | `.ai-doc/data/live-state/auto-mode.json` | Batimentos (remainingMs, lastHeartbeat) |
| presence | `.ai-doc/data/live-state/presence.json` | Identidade ativa / status |
| scheduler | `.ai-doc/data/live-state/queue/*.md` | Alertas de lock/self-audit |
| memory-log | `.ai-doc/data/memory/memory-log.md` | Eventos de auto-ritual |

Atualizar dashboard com:
```bash
node .ai-doc/kernel/scripts/orchestration/telemetry-sync.js
```
*(script descrito em `dashboard.md`)*.

## 6. 🚨 Fallbacks
- **Watcher travado**: `pkill -f auto-mode-service.js` e relançar `npm run ai:auto:service`.
- **ClickUp indisponível**: rodar `ai:auto-ritual -- --skip-dashboard` e registrar alerta na task.
- **Lock antigo**: `npm run ai:sessions -- unlock --window winds-1 --force`.

## 7. 📎 Referências
- Manifesto dos Corações: `.ai-doc/data/orchestration/manifesto.md`
- Task mãe: `.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--orquestracao-coracoes.md`
- Workflow serviço: `.windsurf/workflows/ai-auto-service.md`
