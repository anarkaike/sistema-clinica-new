# 📊 Reports Directory (.ai-doc/data/reports)

> Fonte oficial dos relatórios gerados pelo módulo `___reports`.

---

## 📂 Estrutura
- `dashboard-report.md` → Dashboard completo da fila única (SSoT).
- `lint-report.md` → Resultado do `npm run ai:lint`.
- `tasks-movement-report.md` → Relatório de movimentações da fila.
- `ai-doc-snapshot-*.md` → Snapshots de auditoria (analyze-project).
- `self-evolution/` → registros de auto-evolução.
- `archive/` → relatórios antigos (após manutenção).
- `project-context-summary.txt` → saída bruta do `analyze-project`.

---

## 🔄 Fluxo Operacional
| Relatório | Como gerar | Frequência | Espelho público |
| --- | --- | --- | --- |
| Dashboard | `npm run ai:dashboard` | Semanal / sob demanda | `docs/99--metrics/dashboard.md` |
| Lint Docs | `npm run ai:lint` + `npm run ai:publish-lint` | Sob demanda | `docs/99--metrics/lint-report.md` |
| Movimentações | `node .ai-doc/kernel/scripts/reports/tasks-movement-report.js` | Sob demanda | (opcional) |
| Snapshot | `npm run ai:analyze` | Início de auditorias | N/A |

- Use `tool--dashboard.md`, `tool--status-snapshot.md`, `tool--reports-maintenance.md` como playbooks oficiais.
- Após gerar, linkar o relatório relevante na task/epic/changelog.

---

## 🧹 Manutenção
1. Executar `tool--reports-maintenance.md` periodicamente.
2. Executar `npm run ai:clean-reports` para arquivar relatórios antigos (move para `archive/` com timestamp).
3. Garantir que `docs/99--metrics/*.md` está alinhado (espelhos gerados automaticamente pelo script de dashboard e pelo lint quando necessário).
4. Registrar ações no Coffee Break/task de manutenção.

---

## 🔗 Referências
- Templates: `.ai-doc/ai-modules/___reports/templates/`
- Scripts: `.ai-doc/kernel/scripts/reports/`
- Tools: `.ai-doc/ai-modules/___reports/tools/`
- Config: `.ai-doc/data/memory/system-config.json` → seção `reports`.
