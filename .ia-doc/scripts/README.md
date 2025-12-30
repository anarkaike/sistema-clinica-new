# 🛠️ AI Scripts Registry

Este diretório contém os scripts de automação e manutenção do sistema **AI-Doc-Smart**.

## 📂 Estrutura de Pastas

*   **`./` (Raiz)**: Scripts de entrada (Entry Points). Estes são os executáveis que realizam tarefas completas.
*   **`./utils/`**: Módulos utilitários compartilhados (ex: gerenciador de arquivos).
*   **`./ide-integrations/`**: Módulos específicos para cada IDE (Windsurf, Cursor, Trae, etc.).

## 📜 Regras de Consolidação

Para garantir que os Agentes de IA possam utilizar estas ferramentas eficientemente, seguimos o padrão **Action-Script Interface**:

1.  **Nomenclatura**:
    *   Scripts devem usar `kebab-case.js` (ex: `analyze-project.js`).
    *   Nomes devem ser verbos de ação claros.

2.  **Registro no Manifesto**:
    *   Todo script "público" deve estar registrado em `.ai-doc-smart/ai-manifest.json` na seção `scripts_registry`.
    *   Isso permite que a IA encontre o script pelo seu "shortname" (ex: `analyze` -> `analyze-project.js`).

3.  **Interface de Ação (Action Interface)**:
    *   Todo script deve ter um arquivo correspondente em `.ai-doc-smart/actions/`.
    *   O arquivo de ação (ex: `ACTION--INIT--analyze-project.md`) serve como o "manual de instruções" para a IA.
    *   Ele define **quando** usar, **como** usar e **o que esperar** do script.

## 🚀 Como Criar um Novo Script

1.  **Desenvolva**: Crie o script `.js` nesta pasta. Use `import/export` (ES Modules).
2.  **Registre**: Adicione o nome do arquivo ao `scripts_registry` no `ai-manifest.json`.
3.  **Documente**: Crie um arquivo `ACTION--CTX--nome-do-script.md` na pasta `actions`.

## 🤖 Scripts Disponíveis (Auto-Generated via Manifest)

Consulte o `ai-manifest.json` para a lista oficial e atualizada.

*   `analyze-project.js`: Gera um snapshot do projeto.
*   `fix-docs-warnings.js`: Corrige automaticamente avisos na documentação.
*   `generate-dashboard.js`: Cria o dashboard de qualidade.
*   `generate-docs.js`: Reconstrói a estrutura de documentação.
*   `lint-docs.js`: Verifica regras de linting.
*   `migrate-references.js`: Atualiza referências quebradas.
*   `migrate-template-type.js`: Adiciona metadados de tipo aos arquivos.
*   `setup-windsurf.js`: Configura regras do Windsurf.
*   `update-ai-rules.js`: Sincroniza regras entre IDEs.
