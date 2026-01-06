---
type: task
status: done
priority: high
owner: AI-OrionZen (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
epic_id: EPIC-KERNEL-AUTOEVOLUCAO
tags:
  - auto-evolution
  - analysis
clickup_id: 868gxmqgr
---

# Diagnósticos Proativos do Kernel

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Estruturar uma rotina de scanners automáticos (analysis) que detecte dívidas técnicas e abra tasks antes que o usuário reporte problemas.

## Contexto
Os scanners do módulo ___analysis existem, mas são usados sob demanda. Sem execução periódica, divergências em stack, docs ou código só aparecem quando a sprint já foi impactada. Precisamos definir um pipeline proativo que rode `scanner--project-id`, `scanner--laravel`, `scanner--docs` etc., atualize `active-state.json` e gere relatórios/alertas automáticos.

## 🎯 Objetivo
Estabelecer um pipeline diário de scanners que:
- execute automaticamente todos os scanners críticos e seus playbooks MCP;
- atualize `active-state.json` e registre diffs relevantes; e
- gere alertas/tasks automaticamente quando divergências forem detectadas.

Esse objetivo garante visibilidade antecipada de riscos, permitindo intervenções antes que afetem entregas.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-modules/___analysis/instruction.md](../../ai-modules/___analysis/instruction.md) – workflow oficial dos scanners e active state.
- [.ai-doc/data/analysis/templates/tech-profile.json](../../data/analysis/templates/tech-profile.json) – formato esperado do cache.
- [.ai-doc/ai-modules/___laravel/instruction.md](../../ai-modules/___laravel/instruction.md) – playbooks MCP usados pelos scanners.

### 🔬 Análises Prévias
- [analysis/findings](../../data/analysis/findings/) – base histórica usada como referência para alertas.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260105-auto-evolution-fronts](./AI-ORIONZEN--TASK-20260105-auto-evolution-fronts.md) (Status: In-Dev) – guia macro desta frente.
- [AI-INUYASHA--TASK-20260104-dependency-audit-followup](./AI-INUYASHA--TASK-20260104-dependency-audit-followup.md) (Status: In-Dev) – evidencia lacunas de monitoramento atual.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/analysis/*.js` – entrypoints dos scanners.
- `.ai-doc/data/analysis/active-state.json` – cache que precisa ser mantido atualizado.
- `.ai-doc/kernel/scripts/reports/analyze-project.js` – base para snapshot que pode ser reutilizada.

## 📚 Contexto Herdado (Análise)
Sem análise dedicada; usar `analysis/findings` existentes para calibrar alertas.

## ✅ Checklist / Passo a Passo
- [x] Inventariar scanners disponíveis + dependências MCP (Laravel Boost, ClickUp).
- [x] Definir cronograma e comando único (ex.: `npm run ai:scan-proactive`) que execute todos os scanners críticos.
- [x] Atualizar `active-state.json` automaticamente e comparar diffs para gerar alertas.
- [x] Criar rotina que abra task automaticamente ao detectar divergência severa (fila única em `.ai-doc/data/tasks/` + registro em Coffee-Break).
- [x] Documentar processo no módulo ___analysis/tools (novo playbook).

## 🛠 Plano de Implementação
1. **Inventário & cobertura** – listar scanners e validar dependências (MCP, auth, cache).
2. **Orquestrador de scanners** – script único chamando cada scanner, salvando logs e atualizando active-state.
3. **Detecção & alertas** – comparar active-state anterior x atual, gerar diffs e abrir tasks/entradas na queue.
4. **Documentação & playbook** – publicar tool no módulo ___analysis e anexar instruções às respostas/IDE rules.

## 📏 Definição de Pronto (DoD)
- [x] Scanners executáveis com um único comando e logs consolidados.
- [x] `active-state.json` atualizado durante a execução, com diffs registrados.
- [x] Sistema de alerta cria task/entrada na queue quando divergências são encontradas.
- [x] Playbook/documentação descrevendo como operar e interpretar os alertas.

## 📢 Observações Finais
- Avaliar integração com dashboards (___reports) para exibir últimos alertas.
- Futuro: usar MCP ClickUp para anexar alertas diretamente em tasks afetadas.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada para definir diagnosticos automáticos. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para atender o lint. |
| 2026-01-05 | AI-ORIONZEN | `ai:scan-proactive` revisado com alertas automáticos + playbook publicado. |

## ✅ Entregas & Links
- Script atualizado: `.ai-doc/kernel/scripts/analysis/scan-proactive.js`
- Playbook: `.ai-doc/ai-modules/___analysis/tools/tool--scan-proactive.md`
- Evidência de auto-ritual + scans registrada no `memory-log` e Coffee-Break.
- 2026-01-05 19:07 UTC — `npm run ai:scan-proactive` executado após normalização da queue; relatório `analysis--scan-proactive--2026-01-05T19-07-53-223Z.md` criado sem diffs críticos e sem alertas.
- 2026-01-05 20:13 UTC — nova rodada `npm run ai:scan-proactive`; relatório `analysis--scan-proactive--2026-01-05T20-13-33-311Z.md` confirma active-state estável (0 diffs, nenhum alerta aberto).
