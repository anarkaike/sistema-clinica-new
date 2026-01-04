---
type: action
---

# 📝 PROTOCOLO: STATUS SNAPSHOT (RELATÓRIO RÁPIDO)

**ID:** `STATUS-SNAPSHOT`  
**Gatilhos:** Usuário pede “panorama rápido”, “status textual”, “onde estamos” ou precisa de um resumo sem gráficos.

## OBJETIVO
Gerar um resumo textual ~3-5 pontos usando os dados da fila única `.ai-doc/data/tasks/*.md`, sem depender do dashboard completo.

## PASSO A PASSO

1. **Sincronizar contexto**
   - Certifique-se de que a fila está atualizada (tasks abertas no git e no ClickUp estão alinhadas).
   - Rode `npm run ai:build` se houver dúvidas sobre o cache de templates.

2. **Extrair dados**
   - Liste os arquivos em `.ai-doc/data/tasks/` (ignorando `README.md`).
   - Para cada task relevante:
     - Leia frontmatter (`status`, `owner`, `start_date`, `priority`).
     - Anote últimos updates em `## Passo a Passo` e estado atual.

3. **Montar snapshot**
   - Estruture em bullets:
     1. Quantidade total + distribuição por status (Done/In Progress/Waiting/Blocked).
     2. Principais itens ativos (máx. 3) com objetivo e próximo passo.
     3. Bloqueios/gargalos (se houver).
     4. Entregas recentes ou links úteis (docs, PRs, ClickUp).
   - Use o template genérico `tmp--reports--generic.md` se precisar formalizar o texto.

4. **Publicar**
   - Adicione o snapshot em:
     - Task ativa (se for parte do trabalho atual).
     - Coffee Break (`.ai-doc/data/tasks/11--coffe-break/` ou canal equivalente) para visibilidade.
     - Comentário em ClickUp quando solicitado.

## CRITÉRIOS DE SUCESSO
- Snapshot menciona data/hora e responsável.
- Lista o que está em progresso, bloqueado e entregue recentemente.
- Indica próximos passos ou decisões necessárias.
- Referencia arquivos/links relevantes.

## Histórico
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-04 | AI Kernel | Criação do playbook de snapshot textual. |
