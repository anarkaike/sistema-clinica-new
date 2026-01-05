---
type: action
---

# 📢 PROTOCOLO: PUBLICAR RELATÓRIOS (CLICKUP / COFFEE BREAK)

**ID:** `tool--publish-report.md`  
**Contexto:** Após gerar dashboards, snapshots ou relatórios de lint, precisamos divulgar o resultado para o time (ClickUp, Coffee Break e task ativa).

---

## 🎯 Objetivo
Garantir que qualquer relatório gerado (`dashboard-report.md`, `lint-report.md`, snapshots) seja comunicado e vinculado aos artefatos corretos:

- Task ativa em `.ai-doc/data/tasks/*.md`.
- Registro social no `___coffee-break` (quando fizer sentido).
- Comentário e/ou atualização no ClickUp.

---

## 🤖 Instruções de Execução

### 1. Confirmar o Artefato
1. Verifique em `.ai-doc/data/reports/` o arquivo recém-gerado.
2. Copie os principais highlights (status, gargalos, recomendação).

### 2. Atualizar a Task Local
1. Abra a task ativa em `.ai-doc/data/tasks/AI-...--TASK-....md`.
2. Acrescente uma subseção `## 📊 Último Relatório ({DATA})` com:
   - Link relativo para o arquivo em `.ai-doc/data/reports/...`.
   - Resumo de 3 bullets (estado, riscos, próximos passos).

### 3. Registrar no Coffee Break (opcional)
1. Se o relatório impacta várias pessoas, crie uma nota em `.ai-doc/data/tasks/11--coffe-break/`.
2. Estruture como:
   ```markdown
   ## {DATA} - Relatório {tipo}
   - Task: {nome/link}
   - Destaques: ...
   - Perguntas abertas: ...
   ```

### 4. Publicar no ClickUp
1. Execute o fluxo desejado:
   - Comentário manual na task do ClickUp **OU**
   - Scripts MCP (`tool--sys-clickup-sync`, `tool--sys-clickup-merge`) se estiverem disponíveis.
2. Inclua:
   - Link para o relatório (se replicado no ClickUp).
   - Resumo dos principais dados.
   - Próximas ações solicitadas.

### 5. Sincronizar espelhos públicos
1. Quando houver cópia em `docs/99--metrics/` (ex.: dashboard), valide se foi atualizada.
2. Caso necessário, rode `npm run ai:build` para propagar para IDE rules.

---

## ✅ Critérios de Sucesso
- Task local possui seção `📊 Último Relatório` com data e link.
- ClickUp (ou canal oficial) recebeu comentário/resumo.
- Coffee Break atualizado quando o relatório impacta todo o time.
- Links para `.ai-doc/data/reports/*.md` ou `docs/99--metrics` incluídos na comunicação.

---

## 🔗 Referências
- `.ai-doc/data/reports/dashboard-report.md`
- `.ai-doc/data/reports/lint-report.md`
- `tool--dashboard.md`
- `tool--status-snapshot.md`
- `tool--sys-clickup-sync.md` / `tool--sys-clickup-merge.md`

---

## 📜 Histórico
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-04 | AI Kernel | Criação do playbook de publicação de relatórios. |
