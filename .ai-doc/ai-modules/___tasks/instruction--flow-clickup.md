# 🐙 Flow: ClickUp Integration (Manager)
> **Tipo:** Gestão de Tarefas & Sincronia Bidirecional
> **Uso:** Para trazer tarefas do ClickUp para o ambiente local e levar o progresso de volta.

## 🔄 Ciclo de Vida da Tarefa

### 1. 📥 Pull (Trazer Tarefa)
Quando o usuário disser "Pegue a task XYZ do ClickUp" ou "Comece a task XYZ":
1.  **Busque:** Use a tool de busca do ClickUp (se disponível via MCP) para ler título, descrição e comentários.
2.  **Crie:** Gere um arquivo em `.ai-doc/data/tasks/XYZ-titulo-da-task.md`.
3.  **Template:** Use o template padrão de Task, preenchendo o "Contexto Original" com os dados do ClickUp.

### 2. 🛠️ Work (Desenvolvimento)
Trabalhe normalmente no arquivo `.md` local.
*   Marque os checklists.
*   Adicione notas técnicas.
*   Registre dúvidas.

### 3. 📤 Push (Finalizar & Sincronizar)
Quando terminar a task:
1.  **Resuma:** Leia o arquivo `.md` e gere um resumo do que foi feito (Tech Report).
2.  **Comente:** Use o MCP do ClickUp para postar esse resumo como comentário na task original.
3.  **Status:** Mude o status da task no ClickUp para "Review" ou "Done".
4.  **Limpeza:** Delete o arquivo `.md` local (pois a verdade agora está no ClickUp).

## 💡 Widget: Daily Sync
Se o usuário perguntar "O que temos para hoje?", consulte o MCP do ClickUp listando as tarefas atribuídas ao usuário atual com status "To Do" ou "In Progress".
