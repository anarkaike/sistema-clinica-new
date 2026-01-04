---
title: ACTION--SYSTEM--clickup-sync
description: Padroniza os comandos “sincroniza/baixa/sobe as tasks” entre `.ai-doc` e ClickUp, incluindo naming automático de sprints.
updated: 2025-12-31
---

# ACTION--SYSTEM--clickup-sync (Action)

> **Local padrão:** `.ai-doc/actions/`  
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
   - Consulte `.ai-doc/scripts/system/clickup-sync.config.json` para IDs fixos (ex.: `"spaceId": "90114028730"`). Se faltar o arquivo ou um ID, pergunte antes de criar itens.
2. **Inventariar tasks locais**  
   - Rodar `directory_tree` ou scripts JS para listar `22--get-a-new-task/SPRINT-*/` e coletar metadados (owner, tipo, ausência de `clickup_id`).  
   - Gerar resumo (counts por sprint) para logs/respostas.
3. **Preparar estrutura no ClickUp (via MCP)**  
   - Verificar se existe List/Board para a sprint. Se não houver, criar (`mcp2_clickup_create_list`).  
   - Opcional: criar board view/whiteboard associada se o espaço suportar.
4. **Sobe as tasks (lado local → remoto)**  
   - Para cada `.md` sem `clickup_id`, criar task via MCP (`mcp2_clickup_create_task`) copiando título, descrição e links.  
   - Registrar o ID retornado no frontmatter (`clickup_id: <id>`).  
   - Para tasks com ID, use `mcp2_clickup_update_task` para atualizar descrição/resumo e em seguida `npm run ai:clickup-merge -- diff/apply` para alinhar conteúdo.
5. **Baixa as tasks (lado remoto → local)**  
   - Listar tasks da sprint no ClickUp (`mcp2_clickup_get_list` + `mcp2_clickup_get_task`).  
   - Para cada item sem `.md` correspondente, criar arquivo em `22--get-a-new-task/SPRINT-.../` usando o template adequado.  
   - Preencher frontmatter com `clickup_id`, status e links.
6. **Sincroniza / Merge**  
   - Executar `npm run ai:clickup-merge -- scan|diff|apply` nos arquivos alterados para garantir paridade de descrição.  
   - Registrar resultados no `MERGE-LOG.md` de cada task.  
   - Atualizar métricas (↑ novas / ↕️ modificadas / ↓ baixadas / última sync) para reportar no bloco “🔥 Task Ativa”.

## 3. 🔀 Roteiros Alternativos
- **Modo rápido:** Se o usuário pedir apenas “sobe” ou “baixa”, pule as etapas que não se aplicam.  
- **Falha de MCP:** Caso o ClickUp MCP esteja indisponível, registre o bloqueio na resposta e prossiga apenas com o lado local até novo comando.  
- **Execução parcial em JS:** Inventários, diffs e manipulação de `.md` devem usar scripts locais (Node/CLI), deixando chamadas MCP apenas para o que exige ClickUp.

## 4. 🔗 Referências Úteis
- [Protocolo de Merge ClickUp ↔ `.ai-doc`](../ai-instructions.md#🔄-protocolo-de-merge-clickup--ai-doc)  
- [`ACTION--SYSTEM--clickup-merge.md`](ACTION--SYSTEM--clickup-merge.md)  
- CLI `npm run ai:clickup-merge` @ `.ai-doc/scripts/system/clickup-merge.js`

## 5. 📝 Observações
- Sempre registre estatísticas de sincronização (↑/↕️/↓/última sync) após cada corrida.  
- Depois de ajustes nos templates ou scripts, rode `ACTION--SYSTEM--autoconfig.md`.  
- Apenas use dados pessoais permitidos ao criar tasks no ClickUp (não copie tokens/senhas).
