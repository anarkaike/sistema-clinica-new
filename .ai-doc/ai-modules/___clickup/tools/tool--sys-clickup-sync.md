---
title: tool--sys-clickup-sync
description: Padroniza os comandos “sincroniza/baixa/sobe as tasks” entre `.ai-doc` e ClickUp, incluindo naming automático de sprints.
updated: 2025-12-31
---

# tool--sys-clickup-sync (Action)

> **Objetivo:** Atender comandos rápidos (“sincroniza/baixa/sobe as tasks”) sem depender de instruções adicionais do usuário, usando JS/scripts para o lado `.ai-doc` e o MCP do ClickUp para o lado remoto.

## 1. 🧭 Situação
- **Gatilhos naturais:**  
  - “Sincroniza as tasks” → executar fluxo completo (inventário + subir + baixar + merge).  
  - “Sobe as tasks” → garantir que tudo que está em `.ai-doc` seja criado/atualizado no ClickUp.  
  - “Baixa as tasks” → importar do ClickUp qualquer item que não exista localmente.  
- **Pré-condições:**  
  - Token ClickUp disponível (`CLICKUP_API_TOKEN` ou `CLICKUP_TOKEN`).  
  - Pasta `22--get-a-new-task/SPRINT-*` organizada.  
  - CLI `npm run ai:clickup-merge` acessível para merges/diffs.

## 2. 🚦 Passo a Passo (Função)
1. **Definir sprint alvo automaticamente**  
   - Se o usuário não informar, calcule `SPRINT-${YYYY}-W${isoWeek}` (ISO Week, duas casas).  
   - Use essa nomenclatura tanto para pastas locais quanto para listas no ClickUp.
   - Consulte `.ai-doc/kernel/scripts/system/clickup-sync.config.json` para IDs fixos (ex.: `"spaceId": "90114028730"`). Se faltar o arquivo ou um ID, pergunte antes de criar itens.
2. **Inventariar tasks locais (SSoT)**  
   - Listar `.ai-doc/data/tasks/*.md` e registrar status, owner e se existe `clickup_id`.  
   - Gere um resumo (↑ criadas / ↕️ atualizadas / ↓ baixadas, última sync) para relatar ao final.
3. **Preparar sprint no ClickUp (via MCP)**  
   - Validar/gerar a List da sprint (`mcp2_clickup_create_list`).  
   - Limpar tarefas obsoletas: arquivar/mover manualmente quando a API não permitir exclusão (registre limitações na resposta).  
4. **Sobe as tasks (local → remoto)**  
   - `.md` sem `clickup_id`: `mcp2_clickup_create_task` copiando título, contexto, checklist e links → salvar ID retornado no frontmatter.  
   - `.md` com `clickup_id`: `mcp2_clickup_update_task` e, em seguida, `npm run ai:clickup-merge -- diff/apply` para unificar descrições.  
   - Cada merge gera backup automático e comentário no ClickUp (script já faz isso).  
5. **Baixa as tasks (remoto → local)**  
   - `mcp2_clickup_get_list` + `mcp2_clickup_get_task` para listar tudo da sprint.  
   - Se faltar `.md`, criar usando o template oficial e preencher `clickup_id`, status, links e checklist base.  
6. **Sincroniza / Atualiza caches**  
   - Rodar `ai:clickup-merge -- scan|diff|apply` nos arquivos alterados e registrar em `MERGE-LOG.md`.  
   - Atualizar `.ai-doc/data/clickup/tasks.json` (e derivados) com snapshot filtrado.  
   - Registrar diffs em `memory-log`/task (citar ↑/↕️/↓/última sync e limitações encontradas).  
7. **Checklist automático ao final dos sensores**  
   - Use o novo fluxo `npm run ai:sensors -- <slug> --bundle=<bundle> --run --clickup-task=<TASK_ID> --attachments=<paths>` para publicar o checklist no card assim que `last-sensors.json` for gravado.  
   - Flags disponíveis:  
     - `--clickup-task=<ID>` → comenta checklist + links direto na task.  
     - `--attachments=lint.md,dashboard.md,...` → faz upload dos relatórios gerados.  
     - `--coffee-agent/--coffee-mood/--coffee-message/--coffee-focus/--coffee-task/--coffee-links` → parametrizam o `ai:coffee-post`, evitando prompts interativos.  
   - Exemplos:  
     ```bash
     npm run ai:sensors -- docs_task --bundle insights_bundle --run \
       --clickup-task=868gxmqgt \
       --attachments=.ai-doc/data/reports/lint-report.md,.ai-doc/data/reports/dashboard-report.md \
       --coffee-agent=AI-INUYASHA \
       --coffee-message="Sensores docs_task rodados automaticamente."
     ```

## 3. 🔀 Roteiros Alternativos
- **Modo rápido:** Se o usuário pedir apenas “sobe” ou “baixa”, pule as etapas que não se aplicam.  
- **Falha de MCP:** Caso o ClickUp MCP esteja indisponível, registre o bloqueio na resposta e prossiga apenas com o lado local até novo comando.  
- **Execução parcial em JS:** Inventários, diffs e manipulação de `.md` devem usar scripts locais (Node/CLI), deixando chamadas MCP apenas para o que exige ClickUp.

## 4. 🔗 Referências Úteis
- [Protocolo de Merge ClickUp ↔ `.ai-doc`](../../ai-instructions.md#🔄-protocolo-de-merge-clickup--ai-doc)  
- [`tool--sys-clickup-merge.md`](tool--sys-clickup-merge.md)  
- CLI `npm run ai:clickup-merge` @ `.ai-doc/kernel/scripts/system/clickup-merge.js`

## 5. 📝 Observações
- Sempre registre estatísticas de sincronização (↑/↕️/↓/última sync) após cada corrida.  
- Depois de ajustes nos templates ou scripts, rode `tool--sys-autoconfig.md`.  
- Apenas use dados pessoais permitidos ao criar tasks no ClickUp (não copie tokens/senhas).
- **Falhas esperadas (HTTP 400):** o CLI `ai:clickup-sync` silenciosamente classifica essas respostas como “Ignoradas (esperadas)” sem abortar. Revise o log para ver qual task precisa de ajustes manuais (ex.: status que não existe na lista, custom field obrigatório).  
- **Falhas críticas (401/403/404/5xx):** interrompem o comando — revise token, permissões ou IDs no `clickup-sync.config.json` antes de repetir a sync.  
- O resumo mostra as tasks ignoradas com o motivo; use `ai:clickup-merge` ou edição manual no ClickUp para corrigir antes da próxima rodada.
- **Auto-Consciência:** `npm run ai:clickup-sync` publica automaticamente o estado inicial, sinais por sprint e resultado final (humor/foco) no `memory-log` e no Coffee-Break. Leia esses registros para entender rapidamente o que aconteceu em cada sincronização (lista processada, tasks criadas/movidas, pendências).
