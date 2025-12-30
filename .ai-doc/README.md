# 🧠 .ai-doc (AI Documentation Engine)

> **Caminho**: [Raiz](../README.md) > [.ai-doc](./README.md)
> **Status**: 🟢 Ativo | **Versão do Engine**: 2.0.0 (Kernel Core)

## 🚀 START HERE (Menu Principal)

Para navegar no sistema, iniciar tasks ou acessar conhecimentos, use o **Action Space Principal**:

👉 **[ACTION--SPACE--root.md](./ACTION--SPACE--root.md)** 👈

Este arquivo serve como o **Menu Principal** do Agente de IA.

---

## 🌟 O que é isso?

Esta pasta contém o **Kernel Cognitivo** e a **Infraestrutura de Replicação** para o sistema de documentação do projeto.

Enquanto a pasta `/docs` é o *produto final* (o manual do usuário e técnico), a `.ai-doc` é a *fábrica* (o conjunto de instruções, templates e metadados) que permite a Agentes de IA:

1.  **Entender** a filosofia, estrutura, padrões e arquitetura do projeto instantaneamente.
2.  **Auto-Configurar-se** escrevendo as instruções nos arquivos de configurações das IDEs.
3.  **Reproduzir** a estrutura de documentação do zero.
4.  **Manter** a consistência através de templates rígidos e validadores lógicos.

---

## 🧭 Navegação Rápida

### 🤖 Actions (Fluxos Automatizados)
Instruções técnicas rigorosas que a IA segue para executar tarefas. Veja o [Catálogo Completo](./actions/README.md).

*   **Criar Nova Task**: `ACTION--TASK--create-new.md`
*   **Análise de Bug**: `ACTION--TASK--create-from-tests.md`
*   **Auto-Correção**: `ACTION--SYSTEM--self-correction.md`
*   **Atualizar Regras**: `ACTION--SYSTEM--update-ide-rules.md`

### 📖 Manuais & Conceitos
*   **Manifesto do Kernel**: `ai-manifest.json` (Registro central de caminhos e aliases)
*   **Protocolo de Nomes**: `concepts/CONCEPT--SYSTEM--naming-protocol.md`

---

## 🔧 Scripts & Ferramentas

Disponíveis em `.ai-doc/scripts/`:

*   **`system/init-project.js`**: 🚀 Inicializador. Configura nome do projeto e hidrata os templates em um novo repositório.
*   **`update-ai-rules.js`**: 🔄 Sincronizador Mestre. Lê `ai-instructions.md` e injeta em todas as IDEs.
*   **`generate-docs.js`**: 🏗️ Construtor de Documentação. Recria `/docs-new` baseado nos templates.
*   **`analyze-project.js`**: 🔍 Analista. Gera snapshot do projeto.
*   **`migrate-references.js`**: 📦 Migrador. Atualiza referências antigas para o novo padrão semântico.

---

## 📦 Instalação em Novo Projeto

Ao copiar a pasta `.ai-doc` para um novo projeto, execute o inicializador para configurar o ambiente:

```bash
# Na raiz do projeto
node .ai-doc/scripts/system/init-project.js
```

O script irá:
1. Perguntar o nome e descrição do projeto.
2. Atualizar o `ai-manifest.json`.
3. Substituir placeholders (`NOVO-PROJETO`) em toda a documentação.

---

## ⚙️ Configuração

O arquivo `ai-manifest.json` e `config.json` controlam o comportamento do engine:

- **ai-manifest.json**: Definição do Kernel, caminhos e convenções de nomenclatura.
- **config.json**: Configurações legadas de backup e paths (sendo migrado para manifest).
