# 🛠️ AI Scripts Registry

Este diretório contém os scripts de automação e manutenção do sistema **AI-Smart-Doc**, organizados por domínio funcional.

## 📂 Estrutura de Pastas

A organização segue a lógica de **Functional Grouping** (Agrupamento por Função):

*   **`_core/`**: Bibliotecas, utilitários e configurações compartilhadas. Código de infraestrutura que suporta outros scripts.
    *   *Ex: `utils/file-manager.js`, `logger.js`*
*   **`docs/`**: Scripts relacionados à geração, validação e manutenção da documentação.
    *   *Ex: `generate-docs.js`, `lint-docs.js`, `update-ai-rules.js`*
*   **`reports/`**: Scripts focados em análise de código, métricas e geração de dashboards.
    *   *Ex: `generate-dashboard.js`, `analyze-project.js`*
*   **`system/`**: Configurações de ambiente, integrações com IDEs e leitura de memória do sistema.
    *   *Ex: `setup-windsurf.js`, `read-memory.js`, `ide-integrations/`*
*   **`migrations/`**: Scripts de execução única para atualizações de versão ou refatorações estruturais.
    *   *Ex: `migrate-references.js`*

## 📜 Regras de Desenvolvimento

1.  **Onde criar um novo script?**
    *   Se for um relatório -> `reports/`
    *   Se for automação de doc -> `docs/`
    *   Se for config de IDE -> `system/`
    *   Se for utilitário genérico -> `_core/`

2.  **Imports Relativos**:
    *   Ao importar utilitários do core, lembre-se de ajustar o caminho.
    *   Ex: `import { ... } from '../../_core/utils/file-manager.js'`

3.  **Registro no Manifesto**:
    *   Todo script "público" deve ser registrado em `.ai-doc/ai-package.json` com seu caminho relativo.
    *   Ex: `"lint": "docs/lint-docs.js"`

## 🚀 Scripts Disponíveis

| Propósito | Comando | Descrição |
| :--- | :--- | :--- |
| **Build & Sync** | `node .ai-doc/kernel/build.cjs` | Compila o kernel e sincroniza regras das IDEs. (Antigo `update-ai-rules.js`) |
| Lint de Documentação | `node .ai-doc/kernel/scripts/docs/lint-docs.js` | Valida templates/formatos dos `.md`. |
| Corrigir avisos do lint | `node .ai-doc/kernel/scripts/docs/fix-docs-warnings.js` | Aplica correções automáticas (quando possível). |
| Gerar documentação (scaffold) | `node .ai-doc/kernel/scripts/docs/generate-docs.js` | Reconstrói `/docs` a partir de templates. |
| Gerar dashboard | `node .ai-doc/kernel/scripts/reports/generate-dashboard.js` | Atualiza `docs/index.html` com métricas. |
| Ler memória do sistema | `node .ai-doc/kernel/scripts/system/read-memory.js` | Exibe dados persistidos para diagnósticos. |

> 📌 Dica: adicione aliases no `package.json` (ex.: `npm run ai:health`) para facilitar execuções recorrentes.
