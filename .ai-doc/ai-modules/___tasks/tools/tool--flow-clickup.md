# 🔄 Fluxo: ClickUp Sync
Instruções para sincronização de tarefas com o ClickUp.

## 🎯 Objetivo
Manter o quadro Kanban local (`.ai-doc/data/tasks/`) sincronizado com o ClickUp.

## 🛠️ Ferramentas
*   **Merge:** `npm run ai:clickup-merge`
    *   Lê tarefas do ClickUp.
    *   Cria/Atualiza arquivos Markdown em `data/tasks/`.
    *   Move tarefas entre colunas se o status mudou.

## 📋 Protocolo de Sincronização
1.  **Antes de começar o dia:** Execute `npm run ai:clickup-merge` para puxar novas tarefas.
2.  **Ao finalizar uma task:** Mova o arquivo para `77--done` e execute o script novamente (se configurado para push) ou atualize o ClickUp manualmente.
3.  **Conflitos:** O script prioriza o ClickUp como Fonte da Verdade (SSoT) para status, mas mantém descrições locais se houver alterações não sincronizadas (verifique os logs).

## 🧩 Estrutura de Task ClickUp
As tasks importadas terão um cabeçalho de metadados extra:
```markdown
---
clickup_id: "8678..."
clickup_status: "in progress"
clickup_url: "..."
---
```
Não remova estes metadados.
