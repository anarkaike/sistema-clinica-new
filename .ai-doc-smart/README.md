# 🧠 .ai-doc-smart (AI Documentation Engine)

> **Caminho**: [Raiz](../README.md) > [.ai-doc-smart](./README.md)
> **Status**: 🟢 Ativo | **Versão do Engine**: 1.2.0

## 🌟 O que é isso?

Esta pasta contém o **Código-Fonte Cognitivo** e a **Infraestrutura de Replicação** para o sistema de documentação do projeto.

Enquanto a pasta `/docs` é o *produto final* (o manual do usuário e técnico), a `.ai-doc-smart` é a *fábrica* (o conjunto de instruções, templates e metadados) que permite a Agentes de IA (Trae, Windsurf, Cursor):

1.  **Entender** a filosofia, estrutura, padrões e arquitetura do projeto instantaneamente.
2.  **Auto-Configurar-se** escrevendo as instruções nos arquivos de configurações das IDEs.
3.  **Reproduzir** a estrutura de documentação do zero.
4.  **Manter** a consistência através de templates rígidos e validadores lógicos.

---

## 🧭 Navegação

### 📖 [Manual do Operador (Para Humanos)](./manual/README.md)
**Comece por aqui** se você é um ser humano. Contém guias visuais, filosofias e estratégias detalhadas.
*   [Filosofia Docs First](./manual/01-filosofia-docs-first.md)
*   [Arquitetura do Engine](./manual/03-arquitetura-super-poderes.md)
*   [Workflow Híbrido](./manual/04-guia-workflow-hibrido.md)

### 🤖 [Catálogo de Actions (Para IAs)](./actions/README.md)
Instruções técnicas rigorosas que a IA segue para executar tarefas.
*   [Nova Task](./actions/ai-new-task-action.md)
*   [Análise de Bug](./actions/ai-new-task-from-tests-action.md)
*   [Auto-Correção](./actions/ai-self-correction-action.md)

---

## 🔧 Scripts & Ferramentas

Disponíveis em `.ai-doc-smart/scripts/`:

*   **`update-ai-rules.js`**: 🔄 Sincronizador Mestre. Lê `ai-instructions.md` e injeta em todas as IDEs.
*   **`generate-docs.js`**: 🏗️ Construtor de Documentação. Recria `/docs-new` baseado nos templates.
*   **`analyze-project.js`**: 🔍 Analista. Gera snapshot do projeto.
*   **`setup-windsurf.js`**: 🌬️ Configurador de Workflow para Windsurf.

---

## ⚙️ Configuração

O arquivo `config.json` controla o comportamento do engine:

- **backup_enabled**: Habilita backups de segurança (`.bak`) com timestamp.
- **paths**: Mapeamento centralizado de todos os diretórios alvo.
- **markers**: Definição dos blocos de injeção de código (`<!-- [AI-DOC-SMART] ... -->`).

---

> **Nota:** A pasta `concepts/` foi migrada e expandida para `manual/`. Use o manual como referência principal.
