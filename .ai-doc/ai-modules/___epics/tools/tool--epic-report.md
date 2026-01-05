# 🧾 Tool — Epic Close-out Report
Playbook para encerrar um epic e publicar os resultados.

---

## 🧭 Quando usar
- Epic atingiu os objetivos / KPIs planejados.
- Decisão executiva de encerrar ou pivotar o epic.

---

## ✅ Passos
1. **Consolidar resultados**
   - Resuma conquistas, métricas finais e impacto no produto.
2. **Atualizar documento do epic**
   - Preencher `## ✅ Encerramento` com:
     - Data
     - Resultado
     - Links para tasks/PRs
     - Lições aprendidas
3. **Gerar changelog**
   - Criar entrada em `changelog.json` (type: feature/docs).
   - Referenciar arquivo do epic e principais entregas.
4. **Comunicar stakeholders**
   - Postar resumo (Coffee Break, ClickUp, reunião).
   - Se necessário, anexar relatório ao dashboard.
5. **Arquivar**
   - Mover arquivo para `.ai-doc/data/epics/archive/` ou marcar status `done`.
   - Atualizar `project-state` → remover de `active_epics`.

---

## 📦 Saídas
- Epic documentado com encerramento completo.
- Entrada no changelog + comunicação aos stakeholders.
- Indicadores para próximos epics ou follow-ups (se houver).
