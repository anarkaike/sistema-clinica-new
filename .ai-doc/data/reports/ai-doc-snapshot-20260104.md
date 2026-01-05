---
report: ai-doc-snapshot
date: 2026-01-04
summary: Panorama em tempo real da pasta .ai-doc após alinhamento com layout data-driven.
---

# 📊 Snapshot Atual da `.ai-doc`

## 1. Visão Geral
- **Manifesto ativo**: `.ai-doc/ai-package.json` (system_version 4.2.0, modo compiled).
- **Kernel Compilado**: `.ai-doc/ai-instructions.md` (atualizado via `npm run ai:build`).
- **Layout de dados**: todas as tasks/analysis/memory vivem sob `.ai-doc/data/*`.
- **Lint**: `npm run ai:lint` rodado com sucesso (04/01/2026), relatório em `.ai-doc/data/reports/lint-report.md`.

```
.ai-doc/
├── ai-instructions.md
├── ai-package.json
├── QUICK-START.md
├── README.md
├── ai-modules/              # Cada módulo = instruções parciais
├── data/                    # Estado dinâmico (analysis, tasks, memory, reports...)
├── kernel/                  # Boot + scripts de build/lint/report/tasks
└── queue/, reports/, templates/, responses/, scrum/
```

## 2. Estrutura dos Módulos (`.ai-doc/ai-modules`)
| Módulo | Conteúdo-chave |
| --- | --- |
| `___core` | Boot, spaces (knowledge/quality/scaffold), scripts de sistema. |
| `___identity` | Protocolo de identidade e personas. |
| `___tasks` | Criação/execução/flow ClickUp, template oficial. |
| `___analysis` | Playbooks de scanners, health-check, integração com Laravel Boost. |
| `___templates` | Biblioteca central de templates (`assets/TPL--*.md`). |
| `___responses` | Partials e templates de resposta (default, bugfix, proposal...). |
| `___reports` | Dashboard e modelos de relatório. |
| `___mcp` | Ações ClickUp merge/sync. |
| Integrações IDE (`___windsurf`, `___cursor`, `___trae`, `___copilot`) | Regras específicas de cada IDE. |

Observações:
- Todos os módulos foram ajustados para apontar para `.ai-doc/data/...` ao referenciar tasks/analysis/memory.
- Links que antes dependiam de `manual/` ou `concepts/` inexistentes agora referenciam docs reais (ex.: `docs/40--tech-manual/...`).

## 3. Diretório `data/`
```
.ai-doc/data/
├── analysis/                # findings + active-state
├── memory/                  # project-state.json, snapshots
├── reports/                 # dashboard-report, lint-report, self-evolution
├── tasks/                   # 11--coffe-break ... 77--done (todas vazias no momento)
├── templates/               # (reservado)
└── ...
```
- **analysis/**: `findings/analysis--initial-scan--2026-01-04.md` já compatível com lint.
- **memory/**: `project-state.json` é a nova fonte de verdade; update automatizado via `init-project.js`.
- **tasks/**: estrutura validada (`npm run ai:lint`), cada fase possui `README.md` com convenções.
- **reports/**: contém `lint-report.md`, `dashboard-report.md`, autos `AE-*` e `project-context-summary.txt` produzido pelo scanner.

## 4. Scripts Relevantes (`.ai-doc/kernel/scripts`)
- **Build & Boot**: `build.cjs`, `boot.cjs`, `watch.cjs`.
- **Docs/Lint**: `docs/lint-docs.js`, `docs/fix-docs-warnings.js`, `docs/validate-tasks-structure.js` (agora ciente do path `data/tasks`).
- **Reports**: `reports/analyze-project.js`, `reports/generate-dashboard.js`, `reports/tasks-movement-report.js`.
- **Tasks**: `tasks/create-task.js`, `tasks/list-tasks.js`, `tasks/validate-task.js` → todos usando `.ai-doc/data/tasks`.
- **System**: `system/init-project.js` atualiza `data/memory/project-state.json` + `data/analysis/active-state.json`; integrações com ClickUp (`system/clickup-merge.js`, `system/clickup-sync.config.json`).

## 5. Padrões/Conformidade
- Todos os templates e instruções referenciam o layout data-driven (`.ai-doc/data/...`).
- `ai-package.json` + `boot.cjs` + `ai-instructions.md` sincronizados na versão **4.2**.
- Scripts de lint/report foram executados e geraram saídas atualizadas no diretório `data/reports/`.
- Pastas `manual/` e `concepts/` não existem nesta árvore; qualquer conteúdo equivalente foi redirecionado para `docs/40--tech-manual/...` ou módulos específicos.

## 6. Próximos Passos Recomendados
1. Definir estratégia de "camadas" para o `ai-instructions.md` (ver propostas anteriores). 
2. Se desejar reintroduzir um "Manual" formal, criar fachada (`.ai-doc/manual/README.md`) apontando para os playbooks reais.
3. Automatizar snapshots contextuais em `.ai-doc/data/memory/` para reduzir carga no documento principal.

> Relatório gerado em 2026-01-04 13:16 (UTC-03) após `npm run ai:build` e `npm run ai:lint`.
