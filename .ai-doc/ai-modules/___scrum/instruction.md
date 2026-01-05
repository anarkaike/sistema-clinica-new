# 🔄 Scrum Module
Gerencia o processo ágil do projeto.

## 📅 Rituais
1.5.  **Sprint:** Ciclos de desenvolvimento (definir duração no `.ai-doc/data/memory/project-state.json`).
1.6.  **Epic Sync:** Para cada epic ativo (`___epics`), rodar `tool--epic-sync.md` no mínimo a cada sprint.
2.  **Review:** Ao final de tasks complexas, gere um relatório de análise (`___analysis`) e, se for parte de um epic, atualize o documento correspondente.

## 📝 Artefatos
*   **Epics:** Grandes funcionalidades.
*   **Stories:** Requisitos do usuário.
*   **Tasks:** Unidades de trabalho técnico (Gerenciadas pelo módulo `___tasks`).

## 🚀 Workflow
1.  Analise o requisito (`___analysis`).
2.  Quebre em Tasks (`___tasks`).
3.  Execute.
4.  Atualize o Changelog (`___changelog`).
