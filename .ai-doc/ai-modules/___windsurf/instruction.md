---
type: guide
name: windsurf-ide-module
description: Procedimentos para manter o Windsurf alinhado ao AI Kernel e MCPs.
---

# 🏄 Windsurf IDE Module
Manual de setup e manutenção do Windsurf no contexto do projeto.

## ✅ Checklist Inicial
1. Rodar `npm run ai:list-ids` em chats sem contexto e seguir o protocolo de identidade.
2. Executar `node .ai-doc/kernel/scripts/system/update-ai-rules.js` para atualizar `.windsurfrules` (ou arquivos equivalentes).
3. Validar configurações MCP em `.windsurf/settings.json` apontando para `.ai-doc/kernel/scripts`.
4. Revisar `.windurf/workflows/` relevantes (ex.: `/go-task`) e garantir que estão atualizados com os últimos passos do kernel.

## ⚙️ Setup / Sincronização
- **Prompt mestre:** Windsurf lê diretamente `ai-instructions.md`. Mantenha o arquivo sem lixo ou regras desatualizadas.  
- **Arquivos ignorados:** Confira `.codebaseignore` e inclua `/.ai-doc/data/memory/private` e outros diretórios sensíveis.  
- **Workflows:** Utilize os arquivos em `.windsurf/workflows/*.md` como fonte de verdade; após qualquer alteração nesses workflows, reabra o Windsurf para recarregar.

## 🔌 MCP & Ferramentas
- Windsurf exige que o servidor MCP esteja com dependências instaladas (`npm install`).  
- Em caso de falha de conexão, rodar `node .ai-doc/kernel/watch.cjs` (se aplicável) e verificar logs.  
- Scripts mais usados: `node .ai-doc/kernel/scripts/reports/analyze-project.js` e `node .ai-doc/kernel/scripts/system/update-ai-rules.js`.

## 🧪 Troubleshooting
| Sintoma | Causa provável | Correção |
| --- | --- | --- |
| Windsurf ignora workflows | Cache antigo | Fechar/abrir o editor ou rodar “Reload Window”. |
| MCP não responde | Porta ocupada ou dependências faltando | Verificar processos Node ativos e reinstalar pacotes. |
| Regras desatualizadas | `ai-instructions.md` modificado sem sincronizar | Rodar script de atualização e validar `.windsurfrules`. |

## 📜 Histórico
| Data | Autor | Mudança |
| :--- | :--- | :--- |
| 2026-01-05 | AI Agent | Guia expandido com checklist, MCP e troubleshooting. |
