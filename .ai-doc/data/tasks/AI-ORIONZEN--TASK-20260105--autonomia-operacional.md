---
type: task
status: in_progress
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
epic_id: null
clickup_id: 868gxmmgf
clickup_url: https://app.clickup.com/t/868gxmmgf
---

# Expandir Autonomia Operacional do Kernel

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Habilitar o agente a executar workflows e scripts essenciais sem bloquear o fluxo por confirmações repetitivas, mantendo telemetria clara das ações.

## Contexto
Hoje dependemos de gatilhos manuais para processar `.ai-doc/queue`, publicar relatórios (`dashboard`, `lint`) e sincronizar `presence/identities`. Quando a cadência quebra, o SSoT fica desatualizado e as tasks se acumulam. Precisamos consolidar scripts/watchers que rodem esses rituais em sequência, registre logs e sinalize falhas automaticamente.

## 🎯 Objetivo
Implementar um ciclo diário autoexecutável que:
- rode queue, dashboards e lint sem aguardar confirmação manual;
- sincronize presença/identidades ao final de cada rodada; e
- registre telemetria padronizada para auditoria (links em tasks/ClickUp).

O sucesso desse objetivo libera o operador humano para decisões estratégicas, mantendo o kernel saudável mesmo em sessões longas.

## 🗺️ Mapa de Contexto do Projeto

## 🔎 Inventário de Workflows & Classificação de Risco

| Workflow / Script | Função principal | Classificação proposta | Observações |
| --- | --- | --- | --- |
| `ai-qa-lint` (`node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`) | Valida templates .md | **AUTO** | Operação somente leitura; rodar automaticamente ao preparar docs/tasks. |
| `ai-qa-fix-warnings` | Aplica correções sugeridas pelo lint | **CONFIRMAR** | Faz alterações em lotes; exigir confirmação até termos diff automático seguro. |
| `ai-qa-health-check` | Checklist completo (lint + dashboards + cofres) | **CONFIRMAR** | Longo e pode alterar caches; roda mediante pedido. |
| `ai-sys-autoconfig` (`npm run ai:health`) | Sincroniza regras + health | **CONFIRMAR** | Reaplica regras em todas IDEs; precisa aviso prévio. |
| `ai-sys-build` (`node .ai-doc/kernel/build.cjs`) | Recompila kernel e regras satélite | **CONFIRMAR** | Impacta instruções globais; somente após mudanças em módulos. |
| `ai-sys-clickup-merge` | Faz diff/apply entre .ai-doc e ClickUp | **CONFIRMAR** | Operação bidirecional em fonte externa; manter revisão humana. |
| `ai-sys-clickup-sync` | Atualiza snapshots ClickUp | **AUTO** *(quando token presente)* | Apenas leitura + cache; pode ocorrer no início de cada sessão. |
| `ai-dashboard` / `tool--dashboard` | Gera relatório executivo | **AUTO** | Gera arquivos novos sem sobrescrever existentes; seguro para rodar ao concluir entregas. |
| `ai-task-execute` (workflow) | Guia passo-a-passo para tasks | **AUTO** | Apenas checklist; útil para padronizar execuções. |
| `ai-coffee-break` | Registrar handover social | **AUTO** | Operação de escrita simples em feed interno. |
| `ai-init-analyze` (`node .ai-doc/kernel/scripts/reports/analyze-project.js`) | Snapshot rápido | **AUTO** | Leitura/relatório; pode ser disparado sem bloqueio. |

Critérios adotados:
- **AUTO**: comandos determinísticos, sem efeitos destrutivos, executados com telemetria obrigatória.
- **CONFIRMAR**: comandos que alteram instruções, estado remoto ou arquivos em massa.

## 📡 Padrão de Telemetria Proposto
Sempre que uma automação for executada sem consulta prévia, incluir bloco no final da resposta:

```markdown
⚙️ **Execuções Automáticas**
- `npm run ai:qa-lint` @2026-01-05 02:36:12 (OK)
- `node .ai-doc/kernel/scripts/reports/analyze-project.js` @2026-01-05 02:36:40 (OK)
```

Campos obrigatórios: comando, timestamp, status (OK/FAIL) e, em caso de falha, resumo do erro + próximo passo. O mesmo bloco deve ser replicado no comentário do ClickUp quando a automação fizer parte da task correspondente.

## ✅ Checklists Automatizados Propostos

### 🆕 Nova Task (Fluxo completo)
1. Rodar `ai-init-analyze` para atualizar contexto.
2. Criar arquivo via template e preencher frontmatter.
3. Executar `ai-qa-lint` após preencher seções.
4. Abrir card no ClickUp e gravar `clickup_id`.
5. Registrar telemetria + link no comentário final.

### 🧪 Ciclo QA Preventivo
1. `npm run test` (PHPUnit) ou subset relevante.
2. `pnpm vitest run --runInBand` quando tocar frontend.
3. `npx playwright test --grep "@changed"` para cenários críticos.
4. `npm run ai:qa-lint`.
5. Geração opcional de dashboard (`ai-dashboard`) se a mudança for cross-team.

Esses checklists serão adicionados aos workflows `.windsurf/workflows/ai-task-execute.md` e `.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md` na próxima etapa.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-instructions.md](../../ai-instructions.md) – Regras mestras que definem limites de autonomia.
- [.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md](../../ai-modules/___core/tools/tool--sys-autoconfig.md) – Protocolo atual de sincronização que precisa ser automatizado.
- [.ai-doc/ai-modules/___tasks/instruction.md](../../ai-modules/___tasks/instruction.md) – Define como comunicar ações executadas nas tasks.

### 🔬 Análises Prévias
- *(Nenhuma análise prévia encontrada para este tema.)*

### 📋 Tasks Relacionadas
- *(Nenhuma task direta cadastrada para este objetivo.)*

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/system/update-ai-rules.js` – Script que deve poder ser invocado automaticamente.
- `.ai-doc/kernel/scripts/system/validate-identities.js` – Auxilia na checagem de segurança antes de liberar autonomia.
- `.ai-doc/kernel/boot.cjs` – Base de auto-config; pode exigir ajustes para permitir execuções sem bloqueio.

## 📚 Contexto Herdado (Análise)
*(Vazio – não há análise migrada.)*

## ✅ Checklist / Passo a Passo
- [x] Inventariar workflows/scripts e classificá-los por nível de risco (auto, confirmar, proibido).
- [x] Definir padrão de telemetria nas respostas para registrar comandos executados sem confirmação.
- [x] Criar checklists automatizados para cenários recorrentes (ex.: abrir task, rodar QA) e documentá-los.
- [x] Atualizar instruções relevantes (.cursorrules/.windsurfrules) para refletir a nova autonomia.
- [x] Corrigir execução automática da queue (renomear script para `.cjs` e ajustar referência no auto-ritual).
- [x] Validar ritual completo via `npm run ai:auto-ritual` e registrar saída.

## 🧪 Execuções Registradas (Telemetria Piloto)
```markdown
⚙️ **Execuções Automáticas**
- `node .ai-doc/kernel/build.cjs` @2026-01-05 02:48:30 (OK)
- `node .ai-doc/kernel/scripts/reports/analyze-project.js` @2026-01-05 02:50:05 (OK)
- `npm run ai:auto-ritual` @2026-01-05 04:39:08 (OK)
```

## 🛠 Plano de Implementação
1. **Inventário dos rituais** – consolidar comandos/scripts existentes e validar pré-condições.
2. **Protótipo do orquestrador** – script único chamando queue → relatórios → presence, com try/catch e logs.
3. **Telemetria & alertas** – padronizar bloco nas respostas + integração com Coffee Break quando houver falha.
4. **Documentação & comandos npm** – publicar instrução/tool e registrar novos scripts em README/core.
5. **Cronograma recorrente** – avaliar execução automática diária (cron/local runner) após estabilização.

## 📏 Definição de Pronto (DoD)
- [x] Script único executa todos os rituais críticos sem intervenção manual (auto-ritual agora roda queue/list/process + relatórios + presença).
- [x] Logs e resultados registrados em `.ai-doc/data/memory/memory-log.md` e/ou Coffee-Break.
- [x] Comando npm/documentação disponível em módulo ___core ou ___queue (___queue atualizado + playbook público em docs/40--tech-manual/41--ia/README.md).
- [x] Evidência de execução automática (pelo menos 1 rodada registrada).

## 📢 Observações Finais
- Após estabilizar, avaliar mover execução para cron/local runner.
- Esta task prepara terreno para alertas em tempo real no ClickUp.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada com inventário inicial de rituais. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano de Implementação e Histórico para conformidade do lint. |
