---
title: Painel de Telemetria Consolidada
version: 0.1.0
---

# 📊 Painel de Telemetria (consolidado)

Use este modelo para gerar um snapshot rápido (diário/semanal) combinando scheduler, self-audit, queue, presence/windows, painel de personas e logs.

## Modelo de coleta (manual ou script)
1. **Personas/Janelas**  
   - Ler `.ai-doc/data/identity/last-persona-panel.md` (painel cacheado).  
   - Ler `.ai-doc/data/live-state/windows/*.json` (janela ↔ persona, history).
2. **Scheduler / Auto-ritual**  
   - Última execução/log em `.ai-doc/data/memory/memory-log.md` e queue `.ai-doc/data/queue/`.
3. **Self-audit / validate**  
   - Rodar `node .ai-doc/kernel/scripts/system/validate-identities.js` se suspeita de lock inconsistente.
4. **Auto-mode (drive)**  
   - Estado em `.ai-doc/data/live-state/auto-mode.json` (lido pelo formatter como AUTO_MODE_*).
5. **Logs de personas**  
   - `.ai-doc/data/identity/manager-log.md` (trocas/liberações).

## Template rápido (preencher colando dados dos arquivos acima)
```
# Telemetria <data/hora>
- Corações (janela ↔ persona): <copiar resumo de windows/*.json ou painel>
- Painel (cache): ver `.ai-doc/data/identity/last-persona-panel.md`
- Auto-mode: <status/scope/until/source de auto-mode.json>
- Auto-ritual/scheduler: <última execução / erros> (memory-log/queue)
- Logs do manager: <eventos recentes de manager-log.md>
- Pendências/alertas: <itens>
```

## Gatilho recomendado
- Executar após `persona-manager.js` (para atualizar painel) e, se necessário, `ai:auto-ritual` ou `ai:auto -- --scope="timer Xm"` para acionar rotinas antes de gerar o snapshot.
