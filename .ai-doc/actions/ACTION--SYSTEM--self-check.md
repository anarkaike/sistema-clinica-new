# ⚙️ Action — System Self-Check
> **Objetivo**: rodar uma verificação rápida antes de iniciar qualquer tarefa longa. Confirma se identidade, presença, tasks e changelog estão sincronizados.

---

## 🔍 Checklist Express
1. **Identidade & Presence**
   - Rodar `npm run ai:list-ids` e garantir identidade correta.
   - Atualizar `.ai-doc/data/live-state/presence.json` se necessário.
2. **Kernel & Módulos**
   - Validar `.ai-doc/ai-package.json` vs `.ai-doc/ai-instructions.md`.
   - Conferir se scripts essenciais existem (`.ai-doc/kernel/scripts/system/`).
3. **Tasks & Análises**
   - Ler `.ai-doc/data/tasks/README.md` e últimas tasks em `33--in-dev`.
   - Revisar `.ai-doc/data/analysis/findings/` para alertas ativos.
4. **Changelog**
   - Abrir `.ai-doc/data/changelog/changelog.json` e confirmar última versão.
   - Se houver entrega pendente, preparar entrada no changelog.
5. **Ferramentas IDE**
   - Validar workflows carregados (`.windsurf/workflows/` ou IDE atual).

---

## ✅ Saída Esperada
- Status anotado (OK / Ajustes Necessários).
- Discrepâncias registradas em análise ou task.
- Próximos passos definidos antes de codar.

---

## 🔙 Navegação
- [Action Space Quality](../ACTION--SPACE--quality.md)
- [Action Space Scaffold](../ACTION--SPACE--scaffold.md)
