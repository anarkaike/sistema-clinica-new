# 🌀 Epics Module
Guia oficial para criação, manutenção e sincronização de grandes iniciativas (epics/ondas/programas) que atravessam múltiplas tasks e análises.

---

## 🎯 Objetivo
- Dar visibilidade a movimentos estratégicos.
- Conectar plano macro (epic) com execução micro (tasks, análises, changelog).
- Orientar a IA na priorização e recomendações.

---

## 📂 Estrutura
- **Dados oficiais** → `.ai-doc/data/epics/`
  - `README.md` (convenções)
  - `EPIC-<slug>.md` (um arquivo por epic)
- **Templates** → `./templates/tmp--epic.md`
- **Ferramentas (playbooks)** → `./tools/`
  - `tool--epic-sync.md`
  - `tool--epic-report.md`
- **Scripts (opcional)** → `./scripts/`

---

## 🔧 Fluxo de Criação
1. **Kickoff**
   - Determine nome, owner, objetivos, KPIs.
   - Crie arquivo usando `tmp--epic.md`.
2. **Relacionar artefatos**
   - Adicione tasks em `## Backlog` (links).
   - Liste análises, decisões e riscos.
3. **Registrar no `project-state` (opcional)**
   - Atualize `.ai-doc/data/memory/project-state.json` → `active_epics`.
4. **Comunicar**
   - Avisar no Coffee Break / task mãe.

---

## 🔁 Manutenção
1. Rodar `tool--epic-sync.md` semanalmente (ou por sprint).
2. Atualizar status (descobertas, riscos, KPIs).
3. Fechar o epic com `tool--epic-report.md` → publicar no changelog.

---

## 🧩 Integrações
- **___scrum**: Epics definem objetivos de sprint.
- **___tasks**: Adicionar campo `epic_id` ou seção “Relacionamentos”.
- **___analysis**: Referenciar investigações relevantes.
- **___changelog**: Ao fechar, criar entrada destacando resultados.
- **___memory**: Guardar histórico em `project-state` e `tech-stack` se alterar padrões.

---

## ✅ Checklist Rápido
- [ ] Epic registrado em `.ai-doc/data/epics/`
- [ ] Template preenchido (objetivos, KPIs, timeline, backlog)
- [ ] Tasks/análises linkadas
- [ ] Status revisado periodicamente (tool--epic-sync)
- [ ] Relatório final publicado no changelog

---

## 📜 Histórico
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-04 | AI-RICK | Criação do módulo ___epics e fluxos base |
