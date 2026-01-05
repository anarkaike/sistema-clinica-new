---
type: task
status: in_progress
priority: high
owner: AI-JAY (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
clickup_sync: pending
epic_id: EPIC-ai-kernel-hardening
links:
  - label: Path Audit 20260105
    url: ../reports/findings/20260105-path-audit.md
  - label: Task Mãe
    url: ./AI-STRANGE--TASK-20260105--ai-doc-hardening.md
---

# Hardening + Remediação Estrutural da `.ai-doc`

> **Objetivo**: eliminar todas as divergências estruturais do kernel (paths, templates, tasks, rito de clonagem) garantindo que scripts e documentos apontem **somente** para o SSoT definido em `.ai-doc/data/**` e que exista um guia oficial de "mudinha".

## Contexto
- O backend ainda buscava `docs/changelog.json` (corrigido nesta sessão, precisa registrar).
- Builders/scrips da tech stack dependem de `docs/55--tech-stack`, mas o path oficial não estava documentado no `system-config` nem validado após build.
- Há tasks duplicadas/inconsistentes (`AI-ORIONZEN--TASK-...` com e sem `--`), contrariando o padrão do módulo ___tasks.
- Falta um guia de sanitização/clonagem para replicar a `.ai-doc` com segurança ("Mudinha Guide").
- Rebuild/health não foi executado após os últimos ajustes de paths, logo satélites podem estar defasados.

## Mapa de Contexto
| Artefato | Uso |
| --- | --- |
| `.ai-doc/data/tasks/README.md` | Regras oficiais de nomeação + fluxo single folder |
| `.ai-doc/data/memory/system-config.json` | Paths SSoT utilizados pelos scripts |
| `.ai-doc/kernel/scripts/docs/*.js` | Builders tech stack / docs |
| `.ai-doc/ai-modules/___core/tools/*.md` | Actions principais do kernel |
| `.ai-doc/data/reports/findings/20260105-path-audit.md` | Auditoria prévia com 13 ocorrências |

## Plano (Macro)
1. Criar checklist executável cobrindo todas as frentes de remediação.
2. Executar cada item, registrando evidências (commits/diffs/comandos) no corpo da task.
3. Rodar build + health ao final e anexar bloco de telemetria.
4. Atualizar status para `done` e compartilhar resultado com task-mãe / ClickUp.

## ✅ Checklist de Execução
- [ ] **C1 — Registrar bugfix do backend**: documentar ajuste do `ChangelogController` dentro desta task (Contexto + DoD) e garantir que file reference exista no DoD.
- [ ] **C2 — Tech Stack Builders**:
  - [x] Adicionar caminho `docs/55--tech-stack` ao `system-config` (paths).
  - [x] Rodar `node .ai-doc/kernel/scripts/docs/build-tech-stack.js` e `node .ai-doc/kernel/scripts/docs/build-tech-stack-items.js` para regenerar README/capitulos.
  - [x] Rodar `node .ai-doc/kernel/scripts/docs/import-tech-stack-items.js` para alinhar JSON.
- [ ] **C3 — Sanitizar fila de tasks**:
  - [x] Renomear arquivos fora do padrão `AI-{PERSONA}--TASK-{YYYYMMDD}--slug.md`.
  - [x] Mover/concluir tasks em `tasks/done` e remover duplicidades.
  - [x] Garantir que restem apenas tasks realmente ativas.
- [ ] **C4 — Criar "Mudinha Guide"**:
  - [ ] Novo doc detalhando pré-clone (limpeza) + pós-clone (scripts obrigatórios).
  - [ ] Referenciar no módulo ___core/tool e na task-mãe.
- [ ] **C5 — Build + Health**:
  - [ ] Rodar `node .ai-doc/kernel/build.cjs`.
  - [ ] Rodar `npm run ai:health` (lint + validações) e anexar resultado.
  - [ ] Registrar bloco de telemetria com horários/saída.
- [ ] **C6 — DoD & Encerramento**:
  - [ ] Atualizar seção `## DoD` marcando cada entrega.
  - [ ] Status `done`, citar scripts executados e próxima ação (informar ClickUp).

## Passo a Passo / Evidências
- 2026-01-05 19:13 UTC — Corrigido `ChangelogController` para usar `.ai-doc/data/changelog/changelog.json`. (registrar em C1/DoD)
- 2026-01-05 19:30 UTC — Executados builders da stack técnica:
  - `node .ai-doc/kernel/scripts/docs/build-tech-stack.js`
  - `node .ai-doc/kernel/scripts/docs/build-tech-stack-items.js`
  - `node .ai-doc/kernel/scripts/docs/import-tech-stack-items.js`
  - Resultado: `docs/55--tech-stack/*` e `tech-stack-items.json` regenerados sem erros.
- 2026-01-05 19:38 UTC — Fila de tasks saneada:
  - Renomeado `AI-ORIONZEN--TASK-20260105-autonomia-operacional.md` → `AI-ORIONZEN--TASK-20260105--autonomia-operacional.md`.
  - Movidos arquivos concluídos para `data/tasks/archive/`.
  - Confirmado que `data/tasks/` contém apenas tasks ativas + README.

## DoD
- [ ] Checklist C1–C5 concluído.
- [ ] Referências documentadas (changelog backend, Mudinha Guide, tasks saneadas).
- [ ] Telemetria anexada.
- [ ] Task mãe avisada / ClickUp sincronizado.
