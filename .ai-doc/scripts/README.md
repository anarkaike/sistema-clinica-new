# 📜 Scripts Oficiais (.ai-doc/scripts)

> Índice rápido dos scripts relacionados ao kernel e automações internas.  
> Atenção: os executáveis residem em `.ai-doc/kernel/scripts/`. Esta pasta serve como ponte/documentação.

---

## 📂 Estrutura
- `README.md` — este índice.
- `aliases/` (opcional) — scripts helpers (quando criados).

---

## 🚀 Como Executar
Use sempre `node` apontando para o arquivo em `.ai-doc/kernel/scripts/...`.

Exemplo:
```bash
node .ai-doc/kernel/scripts/docs/generate-docs.js
node .ai-doc/kernel/scripts/system/list-identities.js
```

> Para atalhos `npm run`, consulte `package.json`.

---

## 📚 Principais Categorias

| Categoria | Caminho base | Exemplos |
| --- | --- | --- |
| **Docs & Templates** | `.ai-doc/kernel/scripts/docs/` | `generate-docs.js`, `validate-tasks-structure.js` |
| **System & Kernel** | `.ai-doc/kernel/scripts/system/` | `bootstrap.js`, `list-identities.js`, `update-ai-rules.js` |
| **Reports** | `.ai-doc/kernel/scripts/reports/` | `analyze-project.js`, `tasks-movement-report.js` |
| **Tasks** | `.ai-doc/kernel/scripts/tasks/` | `create-task.js`, `list-tasks.js` |
| **I18n** | `.ai-doc/kernel/scripts/i18n/` | `extract-i18n.js`, `fix-untranslated.js` |
| **Refactoring** | `.ai-doc/kernel/scripts/refactoring/` | `refactor-imports.js` |

---

## ✅ Boas Práticas
1. Antes de rodar qualquer script, leia o próprio arquivo para entender parâmetros.
2. Registre resultados relevantes em `.ai-doc/data/reports/`.
3. Se adaptar um script, documente aqui e atualize o changelog.

---

## 🔗 Referências
- Espaço de Qualidade → `.ai-doc/ai-modules/___core/tools/tool--space-quality.md`
- Health Check → `.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md`
- Guia de Changelog → `.ai-doc/data/changelog/changelog-guide.md`
