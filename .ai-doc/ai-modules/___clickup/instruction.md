# 📋 ClickUp Integration Module
Centraliza os playbooks MCP/CLI relacionados ao ClickUp.

## 🎯 Objetivo
Padronizar fluxos de sincronização, merge e consulta entre `.ai-doc` e ClickUp (tarefas, tempo, comentários).

## 🧱 Estrutura
- `instruction.md` → visão geral (este arquivo)
- `tools/` → playbooks (ex.: sync, merge, tempo, comentários)
- Scripts CLI relacionados: `npm run ai:clickup-merge`, `npm run ai:coffee-post` (handover), `npm run ai:clickup-sync` (futuro)

## 🔌 Servidores MCP
- `clickup` (via `mcp2_clickup_*`)
- Autenticação: `CLICKUP_API_TOKEN` ou configuração em `.ai-doc/kernel/scripts/system/clickup-sync.config.json`

## 📋 Fluxo sugerido
1. **Inventário local** (`.ai-doc/data/tasks/`)
2. **MCP ClickUp** (listar/criar/atualizar)
3. **Merge de descrições** (`npm run ai:clickup-merge -- diff|apply`)
4. **Registrar métricas** (↑ criadas / ↕️ atualizadas / ↓ baixadas / última sync)

## 🔗 Integrações
- `___mcp` (estratégia cache/live + troubleshooting)
- `___tasks` (templates, protocolos de task)
- `tool--sys-clickup-sync.md` / `tool--sys-clickup-merge.md`

## 📝 Boas práticas
1. Sempre preencher o frontmatter `clickup_id` após criar/atualizar task remota.
2. Não sobrescrever descrições remotas sem revisar o diff.
3. Em caso de falha do MCP, registre bloqueio e continue trabalho local até nova sincronização.
