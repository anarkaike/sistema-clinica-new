---
heart_id: Heart-02
persona: AI-STRANGE
window: cursor-1
cadence: "Rituais diários + timers sob demanda"
ritual: auto-ritual + sessions watcher
status: em preparação
---

# 🫀 Playbook — Heart-02 · Cursor · AI-STRANGE

## 1. 🎯 Missão
Manter sessões de investigação/triagem em Cursor, garantindo resposta rápida a filas e hipóteses de scheduler, atuando como coração backup quando Heart-01 estiver saturado.

## 2. ✅ Pré-condições
- Persona AI-STRANGE registrada e desbloqueada (`npm run ai:sessions -- status`).
- Janela `cursor-1` disponível.
- Ambiente com acesso aos scripts `ai:auto-ritual`, `ai:auto`, `ai:auto:service`.
- Tokens ClickUp/telemetria sincronizados.

## 3. 🔁 Cadência
| Frequência | Gatilho | Ação |
| --- | --- | --- |
| Diário (manhã) | Scheduler sinaliza backlog | `npm run ai:auto-ritual -- --identity AI-STRANGE --ide Cursor` |
| Sob demanda | Heart-01 saturado ou watcher down | Rodar `ai:auto -- --scope="timer 15m"` |
| Failover | Queue > 3 itens | Lock janela + executar ritual completo |

## 4. 🧭 Fluxo Operacional
1. **Lock + Presence**  
   ```bash
   npm run ai:sessions -- lock --window cursor-1 --persona AI-STRANGE
   npm run ai:presence -- start --identity AI-STRANGE --dev "Junio Vitorino" --ide Cursor --status focused
   ```
2. **Timer (se necessário)**  
   ```bash
   npm run ai:auto -- --scope="timer 15m"
   ```
   ou rodar watcher: `npm run ai:auto:service -- --scope="timer 15m"`
3. **Ritual**  
   ```bash
   npm run ai:auto-ritual -- --identity AI-STRANGE --dev "Junio Vitorino" --ide Cursor
   ```
4. **Telemetria** — Confirmar atualização automática (ao final do ritual) ou rodar `npm run ai:telemetry`.
5. **Unlock**  
   ```bash
   npm run ai:sessions -- unlock --window cursor-1
   ```

## 5. 🧪 Telemetria & Logs
- Dashboard principal: `.ai-doc/data/orchestration/dashboard.md`
- Journal histórico: `.ai-doc/data/orchestration/journal/`
- Auto-mode: `.ai-doc/data/live-state/auto-mode.json`
- Presence: `.ai-doc/data/live-state/presence.json`
- Memory log: `.ai-doc/data/memory/memory-log.md`

## 6. 🚨 Fallbacks
- **Watcher falhou** → `pkill -f auto-mode-service.js` e reiniciar com novo scope.
- **Persona travada** → `npm run ai:sessions -- unlock --window cursor-1 --force`.
- **ClickUp indisponível** → rodar ritual com `--skip-dashboard` e registrar alerta.

## 7. 🔗 Referências
- Manifesto: `.ai-doc/data/orchestration/manifesto.md`
- Workflow watcher: `.windsurf/workflows/ai-auto-service.md`
- Task mãe: `.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--orquestracao-coracoes.md`
