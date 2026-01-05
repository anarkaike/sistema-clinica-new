---
title: Playbook - Diagnóstico de Saúde IA
description: Checklist completo para garantir que regras, documentação e automações estão sincronizadas antes de grandes entregas.
---

# 🩺 Action: Diagnóstico de Saúde (Health Check)
> **ID**: `tool--qa-health-check.md`  
> **Contexto**: Antes de uma entrega crítica, ou quando notar divergências entre código e documentação.  
> **Tipo**: `ACTION` (Qualidade)

---

## 🎯 Objetivo
Executar um ciclo completo de validação (docs → dashboards → regras → workflows) para assegurar que o ecossistema IA-first está coerente e pronto para execução.

---

## 📊 Matriz de Sensores por Tipo de Entrega

| Tipo de Entrega | Sensores Obrigatórios | Sensores Recomendados | Observações |
| --- | --- | --- | --- |
| Docs/Task Update (sem código) | `ai:lint`, `ai:dashboard` (handover) | `ai:coffee-post` | Garantir templates consistentes antes de publicar. |
| Feature Frontend (Vue/TS) | `npm run test`, `npm run test:changed`, `ai:lint` | `npm run test:coverage`, `ai:dashboard` | Cobertura opcional para features grandes. |
| Feature Backend (Laravel/PHP) | `php artisan test` (ou suites dedicadas), `ai:lint` | `npm run test:fast`, `ai:dashboard` | Registrar na task qual suite rodou. |
| Bugfix crítico / Hotfix | `npm run test`, `npm run test:e2e`, `ai:lint`, `ai:health` | `npm run test:coverage`, `ai:coffee-post` | Health garante regras sincronizadas pré-deploy. |
| Release / Handoff cross-team | `npm run test`, `npm run test:e2e`, `ai:lint`, `ai:dashboard`, `ai:health` | `ai:insights:sync-clickup` | Dashboard + insights alimentam status executivo. |
| Integração externa (ClickUp/Insights) | `ai:insights:sync-clickup`, `ai:lint` | `ai:dashboard` | Mantém telemetria atualizada enquanto ajusta integrações. |

> 📚 Fonte única: `@.ai-doc/data/quality/sensors-matrix.json`. Sempre consulte esse arquivo para confirmar sensores antes de rodar o playbook.

> Always-on: registre timestamp/saída de cada sensor na task ativa ou no Break Room para telemetria futura.

---

## ⚙️ Pré-Requisitos
1. Task ativa registrada em `.ai-doc/data/tasks/33--in-dev/`.  
2. Planos/análises atualizados em `.ai-doc/data/analysis/`.  
3. Ambiente com Node.js disponível para rodar os scripts.

---

## ✅ Checklist Passo a Passo
1. **Status Geral**
   - Ler `.ai-doc/ai-modules/___coffee-break/instruction.md` e `.ai-doc/data/coffee-break/last-post.json` para alertas/contexto.
   - Revisar arquivos recentes em `.ai-doc/data/analysis/findings/`.
2. **Lint da Documentação**
   - Rodar `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`.
   - Corrigir cada arquivo apontado usando o template adequado.
3. **Fix Warnings (opcional, se houver issues)**
   - Executar `node .ai-doc/ai-modules/___analysis/scripts/docs/fix-docs-warnings.js`.
4. **Dashboard & Métricas**
   - Rodar `node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js`.
   - Publicar resumo (print/log) na task ativa ou no Break Room.
5. **Sincronizar Instruções nas IDEs**
   - Executar `node .ai-doc/kernel/scripts/system/update-ai-rules.js`.
   - Confirmar que `.windsurfrules`, `.cursor/rules/...`, `.trae/...`, `.github/...` foram atualizados.
6. **Workflows Windsurf**
   - Conferir `.windsurf/workflows/` para garantir que os arquivos foram regenerados.
7. **Auto-Correção (apenas se persistirem alertas)**
   - Seguir `tool--qa-fix-warnings.md`.
8. **Registrar Resultado**
   - Anotar no Break Room ou na task os passos rodados, links gerados e pendências encontradas.

---

## 🧪 Critérios de Saída
- Nenhum erro pendente no lint.  
- Dashboard atualizado em `.ai-doc/data/reports/dashboard-report.md` (SSoT).  
- Cópia pública (se existir): `docs/99--metrics/dashboard.md`.  
- Arquivos de regras das IDEs sincronizados (timestamp recente).  
- Checklist documentado na task ou Break Room.

---

## 🔗 Referências
- `.ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`  
- `.ai-doc/ai-modules/___analysis/scripts/docs/fix-docs-warnings.js`  
- `.ai-doc/ai-modules/___reports/scripts/generate-dashboard.js`  
- `.ai-doc/kernel/scripts/system/update-ai-rules.js`  
- `tool--qa-fix-warnings.md`

---

## 🔙 Navegação
- [🏠 Menu Principal](../___core/tools/tool--space-root.md)  
- [🧪 Espaço de Qualidade](../___core/tools/tool--space-quality.md)
