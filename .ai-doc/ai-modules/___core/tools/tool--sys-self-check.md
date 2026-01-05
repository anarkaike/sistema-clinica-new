# ⚙️ Action: System Self-Check
> **ID**: `tool--sys-self-check.md`  
> **Contexto**: Execução rápida antes de mergulhar em uma task longa ou iniciar um novo ciclo. Garante que identidade, presença, tasks e changelog estão sincronizados.

---

## 🧭 Checklist Express
1. **Identidade & Presence**
   - Rode `npm run ai:list-ids` e confirme a persona ativa.
   - Atualize `.ai-doc/data/live-state/presence.json` se houver troca.
2. **Kernel & Módulos**
   - Compare `system_version` em `.ai-doc/ai-package.json` vs `.ai-doc/ai-instructions.md`.
   - Garanta que os scripts essenciais existem em `.ai-doc/kernel/scripts/system/`.
3. **Tasks & Análises**
   - Leia `.ai-doc/data/tasks/README.md` e revise as últimas tasks na fila única (`.ai-doc/data/tasks/`).
   - Consulte `.ai-doc/data/analysis/findings/` para alertas ativos.
4. **Changelog**
   - Abra `.ai-doc/data/changelog/changelog.json` e valide `current_version`.
   - Prepare nova entrada se houver entrega pendente.
5. **Ferramentas IDE**
   - Execute `node .ai-doc/kernel/scripts/system/update-ai-rules.js`.
   - Garanta que `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md` e `.github/copilot-instructions.md` foram atualizados.

---

## ✅ Saída Esperada
- Status anotado (OK / Ajustes Necessários).
- Discrepâncias registradas em análise ou task.
- Próximos passos definidos antes de codar.

---

## 🔗 Referências
- `tool--sys-autoconfig.md`
- `.ai-doc/ai-instructions.md`
- `.ai-doc/data/tasks/README.md`
- `.ai-doc/data/analysis/findings/`
- `.ai-doc/data/changelog/changelog.json`

---

## 🔙 Navegação
- [🏠 Menu Principal](tool--space-root.md)
- [🧪 Espaço de Qualidade](tool--space-quality.md)
- [🏗️ Espaço Scaffold](tool--space-scaffold.md)
