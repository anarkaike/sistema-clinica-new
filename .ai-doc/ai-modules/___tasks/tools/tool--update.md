---
type: action
---

# 🚦 Protocolo: Status da Task

> **ID**: `STATUS-TASK`
> **Objetivo**: Fornecer um resumo rápido do progresso de uma ou todas as tasks.
> **Contexto**: O usuário pergunta "Como estão as coisas?" ou "Status da task X".

---

## 🤖 Instruções para o Agente de IA

### 1. 📊 Coleta

Varra a pasta `.ai-doc/data/tasks/33--in-dev/`.

### 2. 📋 Relatório

Gere um resumo formatado:

**Se for uma task específica:**
*   **Título**: {TITULO}
*   **Progresso**: X de Y itens concluídos ({PORCENTAGEM}%)
*   **Bloqueios**: Liste se houver algo impedindo (procure por tags como `BLOCKED` ou notas recentes).
*   **Próximo Passo**: Qual o item imediato a ser feito.

**Se for Geral (Todas as tasks):**
*   Liste cada task ativa com uma barra de progresso visual (ex: `[████░░░░░░] 40%`).
*   Indique quem é a IA responsável (`owner`).

### 3. 🎯 Ação

Pergunte: *"Deseja detalhar alguma task ou 'Trabalhar na Task' agora?"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

