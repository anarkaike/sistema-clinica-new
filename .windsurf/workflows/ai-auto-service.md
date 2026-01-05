---
description: 🔁 Workflow — Serviço Auto-Mode (Watcher)
---

# 🔁 Workflow — Serviço Auto-Mode (Watcher)

> Mantém `auto-mode` rodando continuamente com hot-restart.

## 1. Pré-check
1. `npm install` concluído.
2. Persona/Janela liberadas (`npm run ai:sessions -- status`).
3. Logs configurados (opcional): `mkdir -p .ai-doc/logs`.

## 2. Executar Watcher
```bash
npm run ai:auto:service -- --scope="timer 10s"
```
- Ajuste `--scope` (ex.: `timer 5m`, `until-task AI-XXXX`) conforme o coração.
- Para rodar em background: `nohup npm run ai:auto:service > .ai-doc/logs/auto-mode-service.log 2>&1 &`

## 3. Monitorar
- **Ver PID**: `pgrep -f auto-mode-service.js`
- **Logs**: `tail -f .ai-doc/logs/auto-mode-service.log` (se usando nohup)
- **Estado**: `cat .ai-doc/data/live-state/auto-mode.json`

## 4. Hot-restart
- Ao editar `.ai-doc/kernel/scripts/system/auto-mode.js`, o watcher reinicia sozinho.
- Para reiniciar manualmente: `pkill -f auto-mode-service.js` e rodar novamente o comando.

## 5. Encerrar
- `Ctrl + C` (se foreground) ou `pkill -f auto-mode-service.js`.
- Atualizar presença/telemetria (rodar `npm run ai:auto-ritual` antes de handoff).

## 6. Referências
- Script watcher: `.ai-doc/kernel/scripts/system/auto-mode-service.js`
- Manifesto: `.ai-doc/data/orchestration/manifesto.md`
- Dashboard: `.ai-doc/data/orchestration/dashboard.md`
