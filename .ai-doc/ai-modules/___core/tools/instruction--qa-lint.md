---
type: action
name: qa-lint
description: Como executar e interpretar o lint de QA do kernel AI.
---

# 🧪 Action: QA Lint
> **Objetivo**: rodar a checagem automática de tarefas/docs e registrar o relatório único.  
> **SSoT do relatório**: `.ai-doc/data/reports/lint-report.md`

---

## ✅ Pré-requisitos
1. Dependências instaladas (`npm install`, `composer install`).
2. Workspace atualizado com o branch alvo.
3. Ambiente node configurado (usa scripts npm).

---

## ⚙️ Execução
```bash
npm run ai:lint
```

Esse comando invoca `scripts/lint-docs.js` e grava os resultados diretamente em `.ai-doc/data/reports/lint-report.md` (cópia para `docs/99--metrics/` é opcional).

---

## 📤 Saída Esperada
- Arquivo atualizado: `.ai-doc/data/reports/lint-report.md`
- Se houver divergências críticas, abrir task apontando para a seção correspondente do relatório.

---

## 🧠 Dicas
- Antes de rodar, garanta que os paths no relatório se alinham com `system-config.json` (ex.: `.ai-doc/data/tasks/`).
- Sempre anexe o trecho relevante do `lint-report.md` ao criar uma task ou comentar em PR.

---

## 📜 Histórico
| Data | Autor | Mudança |
| :--- | :--- | :--- |
| 2026-01-04 | AI Agent | Guia criado com SSoT correto para o lint report. |
