# 🩺 Action — QA Health Check
> **Objetivo**: executar um diagnóstico completo antes de releases, migrações ou quando divergências são reportadas.
>
> **Resultado esperado**: documentação sincronizada, dashboards atualizados e riscos registrados em tarefas/análises.

---

## 🧭 Pré-Requisitos
- Identidade e presença atualizadas (`npm run ai:list-ids`).
- Ambiente com Node instalado para rodar scripts do kernel.
- Task ou análise aberta para registrar achados.

---

## 🔍 Passo a Passo
1. **Coletar contexto**
   - Leia `.ai-doc/data/tasks/README.md` e últimas tasks em `33--in-dev`.
   - Consulte `.ai-doc/data/analysis/findings/` para incidentes recentes.

2. **Lint da documentação**
   ```bash
   node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js
   ```
   - Salve os resultados em `.ai-doc/data/reports/lint-report.md`.
   - Caso haja avisos, use `tool--qa-fix-warnings.md`.

3. **Gerar dashboard**
   ```bash
   node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js
   ```
   - O output deve ser armazenado em `.ai-doc/data/reports/dashboard-report.md`.

4. **Verificação de changelog**
   - Abrir `.ai-doc/data/changelog/changelog.json`.
   - Conferir se `current_version` e a última entrada refletem o estado atual.
   - Usar o [Guia do Changelog](../data/changelog/changelog-guide.md) quando precisar adicionar/ajustar versões.

5. **Regras & Workflows**
   - Rodar `.ai-doc/kernel/scripts/system/update-ai-rules.js` se houve alterações em instruções/workflows.
   - Validar que workflows relevantes estão atualizados (ex.: `.windsurf/workflows/`).

6. **Registrar Findings**
   - Caso encontre problemas, crie/atualize arquivo em `.ai-doc/data/analysis/findings/`.
   - Se necessário, abra task em `.ai-doc/data/tasks/33--in-dev/`.

---

## ✅ Checklist de Saída
- [ ] Lint executado e registrado.
- [ ] Dashboard atualizado.
- [ ] Changelog verificado (ou corrigido).
- [ ] Regras/workflows sincronizados.
- [ ] Achados documentados (analysis/task).
- [ ] Comunicação postada (ClickUp/Docs conforme processo).

---

## 🔙 Navegação
- [Action Space Quality](../ACTION--SPACE--quality.md)
- [Action Space Scaffold](../ACTION--SPACE--scaffold.md)
