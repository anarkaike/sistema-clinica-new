# 🔍 Path Audit — 2026-01-05

Objetivo: registrar referências legadas apontando para caminhos inexistentes ou duplicados no kernel/docbase.

## 🚨 Issues encontrados

| # | Arquivo | Trecho | Problema | Ação sugerida |
| - | - | - | - | - |
| 1 | `.ai-doc/ai-modules/___changelog/instruction.md` | `docs/10--tasks/11--coffe-break/identifications/` | Caminho legado para identidades | Atualizar para `.ai-doc/data/identity/identifications/` |
| 2 | `.ai-doc/data/identity/README.md` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo caminho legado | Atualizar para `.ai-doc/data/identity/identifications/` |
| 3 | `.ai-doc/data/reports/self-evolution/AE-20251230-01--migracao-e-autoevolucao.md` | `docs/10--tasks/11--coffe-break/identifications/` | Relatório histórico duplicado | Atualizar referência |
| 4 | `.ai-doc/kernel/scripts/system/list-identities.js` | `docs/10--tasks/11--coffe-break/identifications/` | Script ainda aponta para diretório inexistente | Atualizar script |
| 5 | `.ai-doc/kernel/scripts/system/update-ai-rules.js` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo problema | Atualizar |
| 6 | `.ai-doc/kernel/scripts/system/validate-identities.js` | `docs/10--tasks/11--coffe-break/identifications/` | Mesmo problema | Atualizar |
| 7 | `.windsurf/workflows/ai-greeting-no-context.md` | `docs/10--tasks/11--coffe-break/identifications/` | Workflow manda registrar no path errado | Atualizar |
| 8 | `.cursor/rules/rules-agents.mdc` | `docs/10--tasks/11--coffe-break/identifications/` | Conteúdo propagado ainda sem rebuild completo | Atualizar via build depois de corrigir fonte |
| 9 | `.trae/rules/project_rules.md` | mesmo path | Atualizar via build |
| 10 | `.github/copilot-instructions.md` | mesmo path | Atualizar via build |
| 11 | `.cursorrules` | mesmo path | Atualizar via build |
| 12 | `.windsurfrules` | mesmo path | Atualizar via build |
| 13 | `GEMINI.md` | `docs/10--tasks/11--coffe-break/identifications/` | Guia externo com link antigo | Atualizar |

## ✅ Próximos passos
1. Atualizar cada arquivo-fonte (módulos, README, scripts, GEMINI).
2. Recompilar (`node .ai-doc/kernel/build.cjs`) para propagar regras.
3. Rodar `npm run ai:health` e anexar log à próxima entrada de autoevolução.
