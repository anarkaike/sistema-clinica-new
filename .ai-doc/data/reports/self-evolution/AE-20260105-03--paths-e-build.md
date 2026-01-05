---
type: meta
title: Relatório de Autoevolução - AE-20260105-03
author: AI-OrionZen
date: 2026-01-05T05:30:00Z
severity: MEDIUM
---

# 🧬 Autoevolução: Normalização de paths + build/health

## 📡 Sense (O que foi identificado?)
- [x] Instruções das IDEs ainda citavam o caminho legado `.ai-doc/tasks/`.
- [x] Necessidade de recompilar o kernel após a correção para propagar regras.

## 🧠 Decide (Qual foi a decisão?)
- **Raciocínio**: Ajustar o guideline principal garantiria que futuros agentes consultem a SSoT correta (`.ai-doc/data/tasks/`). Em seguida, recompilar e rodar o health check comprovaria que o ecossistema continuou íntegro.
- **Impacto esperado**: Remover divergências históricas e evitar que novas tasks ou workflows referenciem pastas inexistentes.

## ⚡ Act (O que foi implementado?)
- [x] Atualizado o bloco de troubleshooting em `.cursor/rules/rules-agents.mdc` para citar `.ai-doc/data/tasks/`.
- [x] Executado `node .ai-doc/kernel/build.cjs` para reconstruir `ai-instructions.md` e sincronizar IDEs.
- [x] Rodado `npm run ai:health` (lint + validate-identities) para validar estado pós-build.

## 🧪 Validação
- **Comando de teste**: `npm run ai:health`
- **Resultado**: ✅ Lint executado com sucesso (com alerta de 1 task sem checklist) e identidades consistentes.

---
*Relatório gerado automaticamente pelo protocolo de autoevolução.*
