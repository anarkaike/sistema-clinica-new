---
type: action
---

*   Action: Sincronização de Regras de Agentes (Autoconfig)
*   Descrição: Atualiza as regras de IA (.windsurfrules, .cursor/rules, etc.) a partir da fonte da verdade.
*   Trigger: Manual (via chat) ou sempre que `.ai-doc/ai-instructions.md` for alterado.
*   Ferramentas: Terminal (node)
*   Contexto: O usuário deseja garantir que todos os agentes (Cursor, Windsurf, Copilot) sigam as mesmas diretrizes.

## 📋 Protocolo de Execução

### 1. 📖 Validação da Fonte
Confirme que você tem acesso aos arquivos de configuração:
*   **Fonte de Estratégia**: `.ai-doc/manual/10--agents/strategy-and-rules.md`
*   **Payload de Conteúdo**: `.ai-doc/ai-instructions.md`
*   **Script de Sincronização**: `.ai-doc/scripts/update-ai-rules.cjs`

### 2. 🚀 Execução do Script
Execute o comando abaixo para propagar as regras:

```bash
node .ai-doc/scripts/update-ai-rules.cjs
```

### 3. 🔍 Verificação
Após a execução, confirme se os seguintes arquivos foram atualizados (check timestamp ou conteúdo):
1.  `.windsurfrules`
2.  `.cursor/rules/rules-agents.mdc`
3.  `.trae/rules/project_rules.md`
4.  `.github/copilot-instructions.md`

### 4. 📢 Confirmação
Responda ao usuário com o seguinte bloco:

```markdown
✨ **Regras de IA Sincronizadas com Sucesso!**

- **Fonte**: `.ai-doc/ai-instructions.md`
- **Destinos Atualizados**:
  - ✅ Windsurf (.windsurfrules)
  - ✅ Cursor (.cursor/rules/rules-agents.mdc)
  - ✅ Trae (.trae/rules/project_rules.md)
  - ✅ GitHub Copilot (.github/copilot-instructions.md)

Os agentes agora estão operando com a versão mais recente das diretrizes.
```


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

