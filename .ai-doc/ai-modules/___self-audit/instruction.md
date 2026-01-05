---
title: ___self-audit
description: Módulo responsável por auto-inspeções do kernel IA
---

# Módulo ___self-audit

Este módulo cria ciclos automáticos de reflexão operacional. Ele coleta sinais dos rituais (presence, sessions, queue, documentos gerados) e registra checkpoints em `.ai-doc/data/self-audit/`.

## Objetivos
1. Detectar rapidamente desalinhamentos das personas (presença stale, sessões duplicadas, falta de rituais).
2. Registrar aprendizados diários e planos de correção.
3. Alimentar o arquivo `persona-live-state.md` e futuros relatórios semanais/mensais.

## Estrutura
- **Templates**: usa `tmp--self-audit.md` em `___templates`.
- **Scripts**: `node .ai-doc/kernel/scripts/self-audit/run.js`.
- **Config**: bloco `self_audit` em `system-config.json`.
- **Saída**: `.ai-doc/data/self-audit/YYYY/MM/YYYY-MM-DD-self-audit.md`.

## Rotina oficial
1. Rodar via `npm run ai:self-audit` ou automaticamente pelo `ai:auto-ritual`.
2. Preencher indicadores (presence, sessions, queue, humor).
3. Gerar lista de ações imediatas (ex.: “liberar persona duplicada”, “reativar presença”).
4. Atualizar `persona-live-state.md` quando necessário.

## Flags
- `--identity`, `--dev`: sobrescrevem a persona analisada.
- `--date=YYYY-MM-DD`: gera retroativamente.
- `--force`: sobrescreve arquivo existente.

Manter este módulo sincronizado com quaisquer mudanças em presença/sessions/scheduler para garantir coerência global.***
