# 🔍 Path Audit — 2026-01-05

Objetivo: registrar referências legadas apontando para caminhos inexistentes ou duplicados no kernel/docbase.

## 🚨 Issues encontrados

| # | Arquivo | Trecho | Problema | Ação sugerida | Status |
| - | - | - | - | - | - |
| 1 | `.ai-doc/ai-modules/___changelog/instruction.md` | `docs/10--tasks/11--coffe-break/identifications/` | Caminho legado para identidades | Atualizar para `.ai-doc/data/identity/identifications/` | ✅ Atualizado |
| 2 | `.ai-doc/data/identity/README.md` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo caminho legado | Atualizar para `.ai-doc/data/identity/identifications/` | ✅ Atualizado |
| 3 | `.ai-doc/data/reports/self-evolution/AE-20251230-01--migracao-e-autoevolucao.md` | `docs/10--tasks/11--coffe-break/identifications/` | Relatório histórico duplicado | Atualizar referência | ✅ Atualizado |
| 4 | `.ai-doc/kernel/scripts/system/list-identities.js` | `docs/10--tasks/11--coffe-break/identifications/` | Script ainda aponta para diretório inexistente | Atualizar script | ✅ Atualizado |
| 5 | `.ai-doc/kernel/scripts/system/update-ai-rules.js` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo problema | Atualizar | ✅ Atualizado |
| 6 | `.ai-doc/kernel/scripts/system/validate-identities.js` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo problema | Atualizar | ✅ Atualizado |
| 7 | `.windsurf/workflows/ai-greeting-no-context.md` | `docs/10--tasks/11--coffe-break/identifications/` | Workflow manda registrar no path errado | Atualizar | ✅ Atualizado |
| 8 | `.cursor/rules/rules-agents.mdc` | `docs/10--tasks/11--coffe-break/identifications/` | Conteúdo propagado ainda sem rebuild completo | Atualizar via build depois de corrigir fonte | ✅ Rebuild propagado |
| 9 | `.trae/rules/project_rules.md` | mesmo path | Atualizar via build | ✅ Rebuild propagado |
| 10 | `.github/copilot-instructions.md` | mesmo path | Atualizar via build | ✅ Rebuild propagado |
| 11 | `.cursorrules` | mesmo path | Atualizar via build | ✅ Rebuild propagado |
| 12 | `.windsurfrules` | mesmo path | Atualizar via build | ✅ Rebuild propagado |
| 13 | `GEMINI.md` | `docs/10--tasks/11--coffe-break/identifications/` | Guia externo com link antigo | Atualizar | ✅ Atualizado |

## ✅ Próximos passos
1. Atualizar cada arquivo-fonte (módulos, README, scripts, GEMINI). **(Concluído)**
2. Recompilar (`node .ai-doc/kernel/build.cjs`) para propagar regras. **(Concluído em 2026-01-05)**
3. Rodar `npm run ai:health` e anexar log à próxima entrada de autoevolução. **(Concluído em 2026-01-05)**
