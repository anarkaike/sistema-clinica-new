# 📊 Reports Module
Orquestra geração e publicação de relatórios (dashboards, snapshots e métricas executivas) usando os dados reais da fila `.ai-doc/data/tasks/` e artefatos derivados.

## 🎯 Responsabilidades
1. Consolidar métricas de tasks/auto-evoluções em relatórios Markdown.
2. Publicar dashboards em `.ai-doc/data/reports/*.md` e, quando necessário, em `docs/99--metrics/`.
3. Disponibilizar templates padronizados (`tmp--reports--*.md`) para outros módulos.
4. Expor ferramentas (`tool--*.md`) para operadores humanos ou IAs executarem rotinas de status.

## 🔌 Entradas
- Tasks ativas: `.ai-doc/data/tasks/*.md` (fila única).
- Configurações: `.ai-doc/data/memory/system-config.json` → `reports.dashboard`.
- Template cache: `.ai-doc/data/cache/templates-index.json`.
- Scripts auxiliares: `.ai-doc/kernel/scripts/reports/{generate-dashboard,tasks-movement-report,publish-lint-report,clean-reports}.js`.

## 📤 Saídas
- `.ai-doc/data/reports/dashboard-report.md` (fonte oficial).
- `docs/99--metrics/dashboard.md` (espelho público, opcional).
- Comentários/entregas publicados via ferramentas de workflow (ClickUp, Coffee Break).

## 🧰 Ferramentas
- `tools/tool--dashboard.md` → gera dashboard completo (gráficos + alertas).
- `tools/tool--status-snapshot.md` → sumariza status textual rápido.
- (Adicionar aqui novas ferramentas sempre que surgirem relatórios especializados.)

## 📁 Templates
- `templates/tmp--reports--dashboard.md`
- `templates/tmp--reports--generic.md`
- (Respeite o formato `tmp--reports--{slug}.md`. Overrides podem existir em outros módulos.)

## ✅ Checklist Operacional
1. Verifique se o template cache está atualizado (`npm run ai:build` antes de gerar relatórios).
2. Execute o comando apropriado:
   - `npm run ai:dashboard` → dashboard completo.
   - `npm run ai:publish-lint` após `npm run ai:lint` para espelho público.
   - `npm run ai:clean-reports` para housekeeping.
3. Publique o resultado:
   - Atualize tasks ou ClickUp com o link do relatório.
   - Registre evidências no Coffee Break quando relevante.
4. Anexe o relatório mais recente à task ativa ou ao changelog, se aplicável.

## 🔁 Manutenção
- Se alterar templates/scripts, rode `npm run ai:build`.
- Limpe relatórios antigos executando `npm run ai:clean-reports` (arquiva em `.ai-doc/data/reports/archive/`).
- Garanta que o script leia o layout atual da fila única; ajuste sempre que a convenção de tasks mudar.
