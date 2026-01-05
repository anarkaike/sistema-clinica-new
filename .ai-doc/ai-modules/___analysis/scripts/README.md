# 📂 ___analysis/scripts

Central de automações pertencentes ao módulo de análise. Cada script daqui dá suporte direto aos playbooks de qualidade (`tool--qa-lint`, `tool--qa-fix-warnings`, `tool--qa-health-check`) e aos comandos npm `ai:*` correspondentes. Sempre que mover/renomear um script atualize este arquivo para que os fluxos continuem rastreáveis.

## Scripts disponíveis

| Script | Comando npm | O que faz | Playbooks relacionados |
| :--- | :--- | :--- | :--- |
| `docs/lint-docs.js` | `npm run ai:lint` | Executa o linter “template-aware”: valida estrutura dos arquivos `.md`, roda `validate-tasks-structure.js` antes do lint e gera `data/reports/lint-report.md`. | `tool--qa-lint`, passo 2 do `tool--qa-health-check` |
| `docs/fix-docs-warnings.js` | `npm run ai:fix-warnings` | Aplica correções automáticas para avisos gerados pelo lint (insere seções obrigatórias, metadados, etc.), servindo como etapa de auto-fix. | `tool--qa-fix-warnings`, passo 3 do `tool--qa-health-check` |
| `active-state/ensure-active-state.js` | `npm run ai:active-state:ensure` | Garante que `data/analysis/active-state.json` existe e é JSON válido (copia o template `tech-profile.json` se necessário). | Pré-passo recomendado nos scanners (`scanner--project-id`, `scanner--laravel`, `scanner--vue`) |
| `active-state/sync-active-state.js` | `npm run ai:active-state:sync` | Mescla o template `tech-profile.json` com o arquivo atual, preservando dados existentes e preenchendo campos faltantes. | Manutenção do cache perene antes/depois de análises extensas |

> 💡 **Dica**: use sempre os comandos npm citados acima nos documentos públicos (ai-instructions, regras das IDEs). Assim, se o caminho de um script mudar, basta ajustar o alias em `package.json`.

## Como adicionar novos scripts

1. Coloque o arquivo dentro desta pasta (ou subpastas como `docs/`, `reports/`).
2. Defina um comando npm `ai:alguma-coisa` apontando para o script.
3. Documente-o:
   - Adicione uma linha na tabela acima.
   - Atualize os playbooks/ações impactados para citar o novo comando npm.

## Integração com o fluxo QA

1. `tool--qa-lint` → roda `npm run ai:lint` e lê o relatório gerado.
2. `tool--qa-fix-warnings` → dispara `npm run ai:fix-warnings` se houver muitos avisos.
3. `tool--qa-health-check` → encadeia os dois comandos anteriores antes de seguir para dashboard/regras.

Mantendo esta documentação em dia evitamos divergências entre instruções e automações, reduzindo o esforço de manutenção do módulo.
