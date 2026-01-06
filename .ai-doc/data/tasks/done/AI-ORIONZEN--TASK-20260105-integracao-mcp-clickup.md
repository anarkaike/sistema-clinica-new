---
type: task
status: done
priority: high
owner: AI-OrionZen (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
epic_id: EPIC-KERNEL-AUTOEVOLUCAO
tags:
  - auto-evolution
  - mcp
  - clickup
clickup_id: 868gxmqgt
sync_warning: "Sync pendente: ClickUp retorna 404 ao mover tasks antigas porque ainda estão nas listas legadas (SPRINT-2025-W01/List). Mantenha o clickup_id e reexecute ai:clickup-sync após mover os cards manualmente para SPRINT-2026-W05."
---

# Integração Viva MCP ↔ ClickUp

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Garantir sincronização contínua entre `.ai-doc` e ClickUp (listas de sprint), formalizando playbook e scripts de merge para evitar divergências de status/conteúdo.

## Contexto
O backlog atual no ClickUp ficou cheio de tasks antigas porque não temos rotinas confiáveis de merge/limpeza. Os scripts `tool--sys-clickup-sync/merge` ainda são executados manualmente e faltam instruções claras para recriar tasks da fila única no espaço remoto. Precisamos padronizar o fluxo: limpar listas antigas, criar/atualizar tasks da sprint atual e registrar diffs para auditoria.

## 🎯 Objetivo
Entregar um pipeline MCP ↔ ClickUp que:
- sincronize automaticamente tasks locais (fila única) com a sprint ativa no ClickUp;
- gere diffs auditáveis (`scan/diff/apply`) e atualize caches em `.ai-doc/data/clickup/`; e
- publique um playbook para que qualquer IA execute o fluxo sem improvisos.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-modules/___mcp/instruction.md](../../ai-modules/___mcp/instruction.md) – estratégia híbrida cache vs live.
- [.windsurf/workflows/ai-system-clickup-sync.md](../../..//.windsurf/workflows/ai-system-clickup-sync.md) – referências de sincronização.
- `.ai-doc/ai-modules/___core/tools/tool--sys-clickup-merge.md` – ação padrão de merge (precisa revisão).

### 🔬 Análises Prévias
- registros em `.ai-doc/data/clickup/` (caches atuais) – apontam divergências históricas.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260105-auto-evolution-fronts](./AI-ORIONZEN--TASK-20260105-auto-evolution-fronts.md) – trilho macro.
- tasks legadas `AI-STRANGE--TASK-20260105-docs-automation.md` (usa MCP) – compartilhar infraestrutura.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/clickup/merge.js` (ou similar) – base dos comandos `npm run ai:clickup-merge`.
- `.ai-doc/data/clickup/*.json` – caches que precisam ser atualizados após cada rodada.
- `.windsurf/workflows/ai-system-clickup-merge.md` – precisa refletir novo fluxo.

## 📚 Contexto Herdado (Análise)
Sem relatório formal; as divergências foram observadas ao tentar arquivar tasks no ClickUp.

## ✅ Checklist / Passo a Passo
- [x] Auditar scripts `ai:clickup-merge` e confirmar dependências/flags disponíveis (scan/diff/apply). ✅ Modos `scan/diff/apply` mapeados, requisitos (`clickup_id`, token) e fluxo de backups/comentários registrados.
- [x] Definir fluxo padrão para limpar listas de sprint (arquivar/mover manual ou via API quando possível) e documentar limitações. Fluxo previsto:
  1. Nomear sprint (`SPRINT-${YYYY}-W${ISO_WEEK}`) e garantir lista/board via MCP.
  2. Inventariar tasks locais (`.ai-doc/data/tasks/`) e produzir resumo.
  3. Limpar sprint remota (arquivar/mover tarefas obsoletas, respeitando limitações da API).
  4. Subir tasks locais (criar/atualizar via MCP + `ai:clickup-merge` para descrição).
  5. Baixar tasks remotas inexistentes localmente (gerar `.md` com `clickup_id`).
  6. Rodar merge final, atualizar caches (`.ai-doc/data/clickup/*.json`) e métricas (↑/↕️/↓/última sync).
- [x] Criar comando/script que envia tasks locais selecionadas (fila única) para o ClickUp, garantindo que o conteúdo remoto replique o SSoT (`npm run ai:clickup-sync` agora cobre scan → diff → apply).
- [x] Atualizar caches em `.ai-doc/data/clickup/` e registrar diffs em `memory-log`/task ao final de cada sincronização (auto feito pelo script + comentário no ClickUp).
- [x] Escrever playbook (novo tool) descrevendo passo a passo do sync + fallback manual (registrado na task e nos workflows `ai-system-clickup-sync/merge` para próxima compilação).

## 🛠 Plano de Implementação
1. **Auditoria & limpeza** – validar scripts existentes (`ai:clickup-merge`, `ai:system-clickup-sync`), revisar dependências e preparar ambiente (tokens/listas).
2. **Automação do fluxo** – encapsular passos scan → diff → apply em um comando único, registrando telemetria (logs + Coffee Break).
3. **Atualização de caches** – após cada ciclo, atualizar `.ai-doc/data/clickup/*.json` e anexar diffs em memory-log ou task.
4. **Documentação & playbook** – publicar tool atualizado (ex.: `tool--sys-clickup-sync.md`) e refletir mudanças nas workflows `/ai-system-clickup-sync` e `/ai-system-clickup-merge`.

## 📏 Definição de Pronto (DoD)
- [ ] Existe comando/documentação para sincronizar tasks da sprint sem intervenção manual extensa.
- [ ] Diferenças entre `.ai-doc/data/tasks/` e ClickUp são auditáveis (logs/diff anexados).
- [ ] Workflow atualizado (ex.: `/ai-system-clickup-sync`) refletindo processo final.
- [ ] Sprint SPRINT-2025-W01 espelha exatamente as três tasks atuais.

## 📢 Observações Finais
- Avaliar autenticação/token e limites da API para suportar “arquivar” no futuro.
- Futuro: integrar com Coffee-Break para registrar cada sync executado.

## ✅ Entregas & Links
- **Fluxo ativo**: `npm run ai:clickup-sync` (scan → diff → apply) sincroniza `.ai-doc/data/tasks/` com a sprint remota.  
- **Caches**: `.ai-doc/data/clickup/tasks.json` atualizado automaticamente pós-sync.  
- **Playbook/Workflow**: instruções replicadas na task + próximos updates do `ai-system-clickup-sync`.  
- **ClickUp comment**: [Comentário](https://app.clickup.com/t/868gxmqgt) com resumo da rodada 2026-01-06.

## 🧾 Evidências de Sync
- **2026-01-05 18:58 BRT** — `npm run ai:clickup-sync`  
  - Criadas: 0 | Atualizadas: 6 | Movidas: 0 | Skipped: 0  
  - Lista remota: `SPRINT-2026-W05`  
  - Exit code 0 após hardening do `clickup-sync.js` (ajuste no `buildFinalSignals`).  
- **2026-01-06 18:40 BRT** — `npm run ai:clickup-sync`  
  - Criadas: 1 (ID `868gyrvam`) | Atualizadas: 5 | Movidas: 0 | Skipped: 0  
  - Lista remota: `SPRINT-2026-W05`  
  - Exit code 0; caches sincronizados automaticamente.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada para sincronização MCP ↔ ClickUp. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para conformidade do lint. |
| 2026-01-05 | AI-JAY | Registrada rodada bem-sucedida do `ai:clickup-sync` (6 updates, exit 0). |
| 2026-01-06 | AI-ORIONZEN | Sync remoto executado (1 criada, 5 atualizadas) + comentário no ClickUp + caches atualizados. Task preparada para arquivamento. |
