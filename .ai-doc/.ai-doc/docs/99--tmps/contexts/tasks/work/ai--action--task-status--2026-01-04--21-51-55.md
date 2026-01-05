# 🚦 Protocolo: Status da Task

> **ID**: `STATUS-TASK`
> **Objetivo**: Fornecer um resumo rápido do progresso de uma ou todas as tasks.
> **Contexto**: O usuário pergunta "Como estão as coisas?" ou "Status da task X".

---

## 🤖 Instruções para o Agente de IA

### 1. 📊 Coleta

Liste todos os arquivos `.md` (exceto `README.md`) dentro de `.ai-doc/data/tasks/`.  
Para cada task, carregue frontmatter (`title`, `status`, `owner`, `priority`, `links`) e o checklist para medir progresso.

### 2. 📋 Relatório

Gere um resumo formatado:

**Se for uma task específica:**
*   **Título**: {TITULO}
*   **Progresso**: X de Y itens concluídos ({PORCENTAGEM}%)
*   **Bloqueios**: Liste se houver algo impedindo (procure por tags como `BLOCKED` ou notas recentes).
*   **Próximo Passo**: Qual o item imediato a ser feito.

**Se for Geral (Todas as tasks):**
*   Liste cada task ativa com barra de progresso visual baseada no checklist (ex: `[████░░░░░░] 40%`).
*   Indique IA responsável (`owner`), status atual e se há bloqueio explícito no corpo.
*   Destaque tasks `done` que ainda não foram removidas da fila para incentivar limpeza.

### 3. 🎯 Ação

Pergunte: *"Deseja detalhar alguma task ou 'Trabalhar na Task' agora?"*
