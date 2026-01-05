# 📥 Queue Module
> **Função**: orquestrar filas de execução para o agente IA (playlist em Markdown ou arquivos individuais).

---

## ✅ Formatos suportados
1. **Playlist (`.ai-doc/queue/queue.md`)**  
   - Utilize o template `tmp--queue--playlist.md`.  
   - Cada linha é um checklist apontando para uma task existente:
     ```
     - [ ] AI-ORIONZEN--TASK-20260104--normalizar-queue
     ```
   - Se a linha não apontar para uma task válida, o agente deve localizá-la em `.ai-doc/data/tasks/`.  
     - Não existindo: criar a task antes de manter o item na fila.

2. **Arquivos individuais (`.ai-doc/queue/inbox/`)**  
   - Convenção: `YYYY-MM-DD--[TIPO]--[slug].md` (use o template `tmp--queue--inbox.md`).  
   - Conteúdo mínimo: título, link da task, descrição/resumo e checklist sugerido.  
   - Após execução, mover para `.ai-doc/queue/archive/`.

Estrutura criada automaticamente:
```
.ai-doc/queue/
 ├─ queue.md (opcional)
 ├─ inbox/
 └─ archive/
```

---

## 🔄 Fluxo do Agente
1. **Verificação**  
   - Durante boot ou quando o usuário pedir “Processar Queue”, listar `queue.md` (se existir) ou arquivos em `inbox/`.  
   - Perguntar: *“Há N itens na queue. Deseja que eu processe agora?”*

2. **Processamento FIFO**  
   - Playlist: seguir a ordem das linhas pendentes.  
   - Arquivos: ordenar por data/nome e pegar o mais antigo.

3. **Execução**  
   - Confirmar task referenciada (SSoT).  
   - Se não existir, criar task no padrão `.ai-doc/data/tasks/`.  
   - Executar o que a task descreve; registrar evidências na própria task ou em `memory-log`.

4. **Finalização**  
   - Playlist: marcar `[x]` e mover a linha para a seção “Concluídas” ou remover.  
   - Arquivo: mover para `archive/`.  
   - Informar o usuário sobre o status.

---

## 🧪 Scripts sugeridos
- `node .ai-doc/kernel/scripts/memory/log-event.js "Processada queue item X"` para registrar progresso.  
- (Futuro) `queue/list.js`, `queue/process-next.js` podem automatizar os passos acima.

---

## 📚 Referências
- [README da queue](../../queue/README.md) – detalhes completos e casos de uso.  
- [Template playlist](../___templates/assets/tmp--queue--playlist.md).  
- [Template inbox](../___templates/assets/tmp--queue--inbox.md) e `queue/inbox/README.md`.

---

## 📜 Histórico
| Data | Autor | Mudança |
| :--- | :--- | :--- |
| 2026-01-04 | AI Agent | Arquitetura atualizada (playlist + inbox/archive) e protocolo de execução. |
