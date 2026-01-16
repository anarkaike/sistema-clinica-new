# 📥 Queue System

> **Objetivo**: permitir que o usuário ou automações criem filas de trabalho para o agente IA executar de forma sequencial, seguindo a convenção de tasks do projeto.

---

## 📂 Estrutura

```
.ai-doc/data/queue/
 ├─ README.md (este arquivo)
 ├─ queue.md         # (opcional) playlist única em Markdown
 ├─ inbox/           # arquivos individuais (cada item = 1 entrada)
 └─ archive/         # itens já executados
```

### 1. Playlist em Markdown (`queue.md`)
- Template sugerido: `___templates/assets/tmp--queue--playlist.md`.
- Cada linha deve ser um checklist apontando para uma task existente:
  ```
  - [ ] AI-ORIONZEN--TASK-20260104--normalizar-queue
  ```
- Se uma linha não apontar para uma task válida, o agente deve buscá-la ( via `.ai-doc/data/tasks/` ).  
  - Se não existir, deve criar a task antes de marcar como executável.
- O agente processa de cima para baixo, marcando `[x]` e movendo a linha para a seção “Concluídas” (opcional) ou para o `archive/`.

### 2. Arquivos individuais (`inbox/*.md`)
- Consulte `inbox/README.md` neste diretório para casos específicos.
- Template sugerido: `___templates/assets/tmp--queue--inbox.md`.
- Convenção: `YYYY-MM-DD--[TIPO]--[slug].md`.
- Conteúdo mínimo:
  ```markdown
  # Título
  - Task: AI-ORIONZEN--TASK-20260104--normalizar-queue
  - Descrição: O que precisa ser feito
  - Contexto extra (opcional)
  ```
- Após processar, mover para `archive/` (mantendo o mesmo nome).

---

## 🔄 Fluxo sugerido
1. Usuário cria fila (playlist ou arquivos) com referências a tasks.
2. Agente identifica itens pendentes:
   - Se existir `queue.md`: segue o checklist.
   - Caso contrário, lista arquivos em `inbox/` por ordem cronológica.
3. Para cada item:
   - Confirmar se a task referenciada existe.
   - Executar o que a task descreve ou abrir a task se ela ainda não existir.
   - Registrar resultado (ex.: no `memory-log` ou na própria task).
   - Mover/marcar item como concluído (archive ou `[x]`).

4. Se a queue não estiver vazia durante o boot ou o usuário mencionar “Processar Queue”, o agente deve perguntar:  
   > “Há `N` itens na queue. Deseja que eu processe agora?”

---

## ✅ Boas práticas
- Sempre preferir apontar para tasks existentes (SSoT).  
- Use templates da pasta `___tasks` para criar tasks referenciadas pela queue.  
- Para itens de inbox, use o template `tmp--queue--inbox.md` e salve dentro de `inbox/`.  
- Archive os itens processados para manter a fila limpa.  
- Atualize o usuário ao concluir cada item (ou conjunto de itens).

---

## 📜 Histórico
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-04 | AI Agent | Estrutura inicial do módulo de queue com README e fluxos. |
