# 🧪 Action Space — Qualidade & Governança
> **Contexto**: Central para manter a integridade do ecossistema IA-first: lint, dashboards, health-checks e sincronização de regras.
>
> **Quando usar**: Sempre que detectar divergências entre código e documentação ou antes de fechar uma entrega.

---

## ⚙️ Rotina Rápida
1. **Captar alertas**  
   - Leia `.ai-doc/data/tasks/README.md` e `.ai-doc/data/analysis/findings/`.
2. **Rodar lint**  
   - `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`
3. **Gerar dashboard**  
   - `node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js`
4. **Executar Health Check**  
   - Siga `./actions/ACTION--QA--health-check.md`
5. **Atualizar changelog / tasks**  
   - Garantir que `changelog.json` e tasks reflitam correções aplicadas.

---

## 🛠️ Ferramentas e Playbooks
- **Checklist oficial** → `./ai-modules/___core/tools/tool--space-quality.md`
- **QA Lint** → `./ai-modules/___analysis/tools/tool--qa-lint.md`
- **QA Fix Warnings** → `./ai-modules/___analysis/tools/tool--qa-fix-warnings.md`
- **Health Check** → `./actions/ACTION--QA--health-check.md`
- **Atualizar regras** → `.ai-doc/kernel/scripts/system/update-ai-rules.js`
- **Dashboard** → `./ai-modules/___reports/tools/tool--dashboard.md`

---

## ✅ Checklist de Saída
1. Lint sem erros ou com apontamentos registrados.
2. Dashboard atualizado e armazenado em `.ai-doc/data/reports/`.
3. Health check concluído com plano de ação (se necessário).
4. Changelog sincronizado com as mudanças.
5. Stakeholders informados (task/ClickUp/comentário).

---

## 🔙 Navegação
- [Menu Principal](./ai-modules/___core/tools/tool--space-root.md)
- [Action Space Scaffold](./ACTION--SPACE--scaffold.md)
- [Action Space Knowledge](./ACTION--SPACE--knowledge.md)
