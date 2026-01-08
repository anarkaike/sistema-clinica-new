# ___core/tools

Catálogo de actions e spaces do módulo core. Sempre que criar ou renomear um tool, atualize esta tabela e rode `node .ai-doc/kernel/build.cjs` para propagar aos arquivos de regras.

| Tool | Tipo | Quando usar | Scripts/Referências |
| :--- | :--- | :--- | :--- |
| `tool--space-root.md` | Space | Hub principal para navegar entre criação, qualidade e conhecimento. | Linka `tool--space-scaffold`, `tool--space-quality`, `tool--space-knowledge` |
| `tool--space-scaffold.md` | Space | Criar tasks, análises ou personas. | Templates em `___tasks`, `___analysis`, workflows em `.windsurf/` |
| `tool--space-quality.md` | Space | Rodar lint, dashboard e health-check. | `npm run ai:lint`, `npm run ai:fix-warnings`, `npm run ai:dashboard` |
| `tool--space-knowledge.md` | Space | Consultar manuais, nomenclatura e regras. | `docs/`, `ai-instructions.md`, `tool--init-understand.md` |
| `tool--init-bootstrap.md` | Action | Primeira execução em um projeto ou após copiar `.ai-doc`. | Pergunta identidade, orienta rodar `tool--sys-update-rules.md` |
| `tool--init-analyze.md` | Action | Rodar snapshot rápido (`analyze-project.js`). | `node .ai-doc/kernel/scripts/reports/analyze-project.js` |
| `tool--init-understand.md` | Action | Entender contexto atual combinando análise + memória. | `analyze-project.js`, `read-memory.js` |
| `tool--sys-autoconfig.md` | Action | Sincronizar regras das IDEs e registrar autoevolução completa. | `npm run ai:health`, `npm run ai:update-rules`, `npm run ai:auto-recovery` |
| `tool--sys-build.md` | Action | Recompilar kernel (gera `ai-instructions.md`). | `node .ai-doc/kernel/build.cjs` |
| `tool--sys-update-rules.md` | Action | Atualizar arquivos de regra das IDEs manualmente. | `node .ai-doc/kernel/scripts/system/update-ai-rules.js` |
| `tool--sys-auto-recovery.md` | Action | Rotina automática para corrigir locks de identidades, validar formatter e atualizar dashboard. | `npm run ai:auto-recovery` |
| `tool--sys-gen-structure.md` | Action | Regenerar `/docs` a partir do modelo semântico. | `node .ai-doc/kernel/scripts/docs/generate-docs.js` |
| `tool--sys-migrate-refs.md` | Action | Ajustar links/nomenclaturas após renomeações. | `node .ai-doc/kernel/scripts/migrations/migrate-references.js` |
| `tool--sys-migrate-tpl.md` | Action | Preencher `type:` e outros metadados em arquivos legados. | `node .ai-doc/kernel/scripts/migrations/migrate-template-type.js` |
| `tool--sys-auto-loop.md` | Action | Execução prolongada do agente IA com autonomia estendida. | `npm run ai:auto`, `.ai-doc/kernel/scripts/system/auto-mode.js` |
| `tool--sys-scan-paths.md` | Action | Scanner de paths legados para auditoria de referências. | `node .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs` |

> 💡 Use SEMPRE os nomes acima (prefixo `tool--`). Isso mantém o kernel coerente com o padrão atual dos módulos e das IDEs.
