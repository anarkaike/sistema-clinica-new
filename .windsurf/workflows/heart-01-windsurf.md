---
description: 💓 Heart-01 · Neon Pulse (Windsurf + AI-JAY)
---

# Workflow — Heart-01 (Windsurf · AI-JAY)

> Objetivo: garantir que o coração “Neon Pulse” mantenha cadência diária (08h/20h), execute auto-rituais e registre telemetria completa.

## 1. Pré-condições (antes de abrir a janela)
1. Verifique se `CLI-DEMO` está liberada (evitar conflitos com AI-RICK).
2. Confirme o dev responsável (Junio Vitorino) e a identidade ativa desejada (AI-JAY).
3. Abra este workflow e o manifesto (`.ai-doc/data/orchestration/manifesto.md`) para validar cadências planejadas.

## 2. Boot da janela (Windsurf)
1. Rodar o Persona Manager com o ID da janela atual (ex.: `winds-1`):
   ```bash
   node .ai-doc/kernel/scripts/system/persona-manager.js --window winds-1 --persona AI-JAY --dev "Junio Vitorino"
   ```
2. Se houver conflito, executar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window winds-1
   ```
   e repetir o passo anterior.
3. Rodar `npm run ai:list-ids` e registrar o painel no greeting inicial (protocolos de identidade).

## 3. Ritual Diário (manhã e noite)
1. **Auto-ritual**:
   ```bash
   npm run ai:auto-ritual
   ```
2. **Scheduler + sensores** (quando necessário):
   ```bash
   node .ai-doc/kernel/scripts/system/scheduler.js
   node .ai-doc/kernel/scripts/system/self-audit.js
   ```
3. Atualizar o dashboard:
   ```bash
   npm run ai:auto -- --scope="dashboard refresh"
   ```
   (até automatização final, editar manualmente `.ai-doc/data/orchestration/dashboard.md`).

## 4. Telemetria & Storytelling
1. Registrar eventos relevantes em `.ai-doc/data/identity/manager-log.md`.
2. Atualizar o painel `dashboard.md` com último pulso, alertas e cadência cumprida.
3. Preencher storytelling diário usando o template “Batimento Diário” (seção 5 do manifesto).

## 5. Encerramento da Janela
1. Garantir que não há comandos pendentes em execução.
2. Rodar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window winds-1
   ```
3. Adicionar nota final na task ativa (`AI-ORIONZEN--TASK-20260105--orquestracao-coracoes.md`) resumindo o ciclo.

## 6. Falhas Comuns & Correções Rápidas
- **Auto-drive falhando (ESM/CJS)**: renomear o script para `.cjs` ou usar `createRequire` antes de relançar `npm run ai:auto`.
- **Lock preso em outra janela**: executar `validate-identities.js` e, se necessário, liberar a janela conflitante.
- **Dashboard desatualizado**: reabrir `dashboard.md`, sincronizar timestamps e indicadores conforme a coleta mais recente.
