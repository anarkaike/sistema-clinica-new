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
    *   Todo script "público" deve ser registrado em `.ai-doc/ai-manifest.json` com seu caminho relativo.
    *   Ex: `"lint": "docs/lint-docs.js"`

## 🚀 Scripts Disponíveis

Consulte o `package.json` para os comandos de execução rápida (`npm run ai:*`) e o `ai-manifest.json` para o registro completo.
