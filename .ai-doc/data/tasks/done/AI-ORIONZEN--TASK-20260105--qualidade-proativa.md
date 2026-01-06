---
type: task
status: done
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
epic_id: null
clickup_id: 868gxmmgm
clickup_url: https://app.clickup.com/t/868gxmmgm
---

# Implementar Sensores de Qualidade Proativa

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Ampliar o monitoramento preventivo (lint, testes e métricas) para que cada entrega execute checagens automáticas e reporte riscos antes de impactar o time.

## Contexto
O fluxo atual depende de lembretes manuais para rodar lint, testes e scanners de saúde. Isso faz com que problemas só apareçam após merge ou em QA tardio. Precisamos mapear os sensores existentes, padronizar quais devem rodar por tipo de entrega e incluir recomendações automáticas dentro das respostas do agente.

## 🎯 Objetivo
Definir e automatizar uma matriz “tipo de entrega x sensores obrigatórios” que:
- garanta execução consistente de lint, testes e dashboards;
- gere recomendações automáticas nas respostas; e
- registre telemetria dos sensores executados para futura auditoria.

Assim, cada entrega passa por checagens preventivas antes de seguir para revisão/merge.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md](../../ai-modules/___analysis/tools/tool--qa-health-check.md) – Checklist oficial de saúde.
- [.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md](../../ai-modules/___analysis/tools/tool--qa-lint.md) – Fluxo do linter de docs/tasks.
- [.ai-doc/ai-modules/___reports/tools/tool--dashboard.md](../../ai-modules/___reports/tools/tool--dashboard.md) – Geração de dashboards para reportar saúde do projeto.
- [package.json](../../package.json) – Scripts npm com lint/test/playwright.

### 🔬 Análises Prévias
- *(Nenhuma análise prévia diretamente relacionada.)*

### 📋 Tasks Relacionadas
- *(Nenhuma task vinculada diretamente a sensores de qualidade.)*

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/system/health-check.js` – Base do checklist de saúde (a confirmar durante o inventário).
-| `npm run ai:insights:sync-clickup` | Importar alertas ClickUp | Geração de insights/alertas proativos. | Alimenta `.ai-doc/data/clickup/tasks.json` + eventos. |
| `npm run ai:coffee-post` | Registro social/handover | Após concluir etapas críticas. | Publica no coffee break. |

> **Fonte:** scripts listados em `package.json` + playbooks `tool--qa-health-check.md`, `tool--qa-lint.md`, `tool--dashboard.md`.

## 📊 Matriz "Tipo de Entrega x Sensores"

| Tipo de Entrega | Sensores Obrigatórios | Sensores Recomendados | Observações |
| --- | --- | --- | --- |
| Docs/Task Update (sem código) | `ai:lint`, `ai:dashboard` (quando houver handover) | `ai:coffee-post` | Garantir templates consistentes antes de publicar. |
| Feature Frontend (Vue/TS) | `npm run test`, `npm run test:changed`, `ai:lint` | `npm run test:coverage`, `ai:dashboard` | Cobertura opcional para features grandes. |
| Feature Backend (Laravel/PHP) | PHPUnit suite relevante (ex.: `php artisan test`/scripts dedicados), `ai:lint` | `npm run test:fast`, `ai:dashboard` | Registrar no checklist qual suite foi executada. |
| Bugfix crítico / Hotfix | `npm run test` (ou subset afetado), `npm run test:e2e` (fluxo impactado), `ai:lint`, `ai:health` | `npm run test:coverage`, `ai:coffee-post` | Health garante identidades e regras sincronizadas antes do deploy. |
| Release Preparation / Handoff cross-team | `npm run test`, `npm run test:e2e`, `ai:lint`, `ai:dashboard`, `ai:health` | `ai:insights:sync-clickup` | Dashboard + insights alimentam status executivo. |
| Integração externa (ClickUp/Insights) | `ai:insights:sync-clickup`, `ai:lint` | `ai:dashboard` | Útil para monitorar riscos enquanto ajusta integrações. |

> A matriz deve ser replicada nos playbooks correspondentes (`tool--qa-health-check.md`, `tool--qa-lint.md` e `.windsurf/workflows/ai-task-execute.md`) na etapa de automação.

## 🧪 Execução Piloto — Docs/Task Update

- Sensores obrigatórios:
  - `ai:lint` — ✅ 2026-01-06 18:55 UTC (`npm run ai:lint`) com relatório atualizado em `.ai-doc/data/reports/lint-report.md`.
  - `ai:dashboard` — ✅ 2026-01-06 18:57 UTC (`npm run ai:dashboard`) gerando `.ai-doc/data/reports/dashboard-report.md` + espelho `docs/99--metrics/dashboard.md`.
- Sensor recomendado:
  - `ai:coffee-post` — ✅ 2026-01-06 18:58 UTC (`npm run ai:coffee-post -- --agent AI-ORIONZEN --message "Pilot sensors for docs_task executado"`) registrando foco e evidências.
- Evidências:
  - Coffee break registrado em `.ai-doc/data/coffee-break/timeline.json` e `moods/AI-ORIONZEN.md`.
  - Relatórios de lint e dashboard atualizados conforme paths acima.

```markdown
⚙️ **Execuções Automáticas**
- `npm run ai:sensors -- docs_task` @2026-01-06 18:54 UTC (plano carregado da matriz)
- `npm run ai:lint` @2026-01-06 18:55 UTC (OK)
- `npm run ai:dashboard` @2026-01-06 18:57 UTC (OK)
- `npm run ai:coffee-post -- --agent AI-ORIONZEN ...` @2026-01-06 18:58 UTC (OK)
```

## ✅ Entregas & Links
- Script auxiliar `ai:sensors` (`.ai-doc/kernel/scripts/quality/run-sensors.js`) + comando `npm run ai:sensors -- <slug>` para consultar a matriz.
- Workflow atualizado: `.windsurf/workflows/ai-task-execute.md` agora referencia o script e obriga registrar o plano na task/ClickUp.
- Matriz oficial: `.ai-doc/data/quality/sensors-matrix.json` (SSoT consumido pelo script e pelos playbooks `tool--qa-health-check.md` / `tool--qa-lint.md`).
- Evidências do piloto: lint (`.ai-doc/data/reports/lint-report.md`), dashboard (`.ai-doc/data/reports/dashboard-report.md` + `docs/99--metrics/dashboard.md`), coffee-break (`.ai-doc/data/coffee-break/timeline.json`).

## ✅ Checklist / Passo a Passo
- [x] Inventariar sensores existentes (lint, testes PHP, Playwright, Vitest, dashboards) e seus gatilhos atuais.
- [x] Definir matriz "tipo de entrega" x "sensores obrigatórios" e documentar.
- [x] Automatizar recomendações nas respostas (template em `.ai-instructions.md` / `.cursorrules`).
- [x] Demonstrar execução completa em uma entrega piloto e anexar evidências.

## 🛠 Plano de Implementação
1. **Inventário & classificação** – mapear sensores atuais (scripts npm, workflows, playbooks) e definir níveis (obrigatório/opcional).
2. **Matriz & documentação** – publicar matriz em README/tool e atualizar templates de resposta com recomendações dinâmicas.
3. **Automação** – criar rotina/workflow que sugira ou execute sensores conforme o tipo de entrega.
4. **Piloto** – aplicar a matriz em uma task recente, registrar logs/outputs e ajustar conforme feedback.

## 📏 Definição de Pronto (DoD)
- [x] Inventário publicado na task.
- [x] Matriz anexada e referenciada nas instruções/tarefas.
- [x] Templates de resposta atualizados para incluir os sensores.
- [x] Execução piloto registrada com logs/comandos.

## 📢 Observações Finais
Coordenar com o módulo ___responses para ajustar o formato das respostas e evitar aumento excessivo de verborragia. Registrar qualquer script adicional em `.ai-doc/kernel/scripts/system/`.

## 🧾 Inventário de Sensores Atuais

| Sensor / Script | Categoria | Quando usar | Observações |
| --- | --- | --- | --- |
| `npm run ai:lint` | Documentação / Templates | Sempre que atualizar docs/tasks ou antes de qualquer handoff. | Gera `.ai-doc/data/reports/lint-report.md` e valida estrutura das tasks. |
| `npm run ai:dashboard` | Métricas / Reports | Após encerramento de entregas relevantes ou handovers. | Atualiza `.ai-doc/data/reports/dashboard-report.md` + espelho em `docs/99--metrics/`. |
| `npm run test` / `npm run test:changed` | Frontend (Vitest) | Features/bugfixes Vue/TS. | `test:changed` acelera execuções focadas; registrar suite coberta na resposta. |
| `php artisan test` / suites PHPUnit | Backend (Laravel/PHP) | Features/bases Laravel e integrações backend. | Indicar módulos impactados no checklist/padrão da task. |
| `npm run test:e2e` (Playwright) | Fluxos críticos / regressões | Bugfix hotfix, releases ou mudanças que afetam journey completa. | Pode usar variantes (`headed`, `debug`) conforme severidade. |
| `npm run ai:health` | Health / Identidades | Antes de deploys críticos e hotfixes. | Roda lint + valida identidades; garante kernel sincronizado. |
| `npm run ai:insights:sync-clickup` | Integrações externas | Quando houver ajustes ClickUp/Insights. | Alimenta `.ai-doc/data/clickup/tasks.json` e gera alertas de risco. |
| `npm run ai:coffee-post` | Comunicação | Encerramentos com handover humano. | Mantém histórico social do kernel e reforça recomendações aos devs. |

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada para ampliar sensores proativos. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para adequar ao lint. |
