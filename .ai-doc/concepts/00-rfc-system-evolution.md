---
type: concept
---

# 🧠 RFC: AI-Smart-Doc System Architecture (v3)

> **Status**: Ativo / Evolução
> **Versão**: 3.0 (Consolidação da Arquitetura AI-OS)
> **Data**: 2025-12-30

---

## 1. Manifesto: O "AI-OS" (AI Operating System)

A documentação deixa de ser um repositório passivo de textos para se tornar um **Sistema Operacional Executável por LLMs**.
A pasta `.ai-doc` não é apenas uma coleção de arquivos, é o **Kernel** do agente.

### Princípios Fundamentais
1.  **Code-Like Docs**: Documentação tratada com o mesmo rigor, versionamento e estrutura de código.
2.  **Self-Bootstrapping**: O sistema deve ser capaz de ensinar a IA a usá-lo sem instruções externas prévias.
3.  **Semantic File System**: O nome e a localização do arquivo são a API de leitura do agente.
4.  **Action-Driven**: O trabalho é realizado através de fluxos de execução (Actions) definidos e seguros.

---

## 2. O Kernel e Inicialização

O sistema possui um ciclo de vida de inicialização para garantir que o Agente esteja sempre sincronizado com as regras do projeto.

### 2.1. O Bootloader (`ACTION--INIT--bootstrap-system.md`)
*   **Local**: Raiz de `.ai-doc/`.
*   **Função**: É o ponto de entrada universal.
*   **Fluxo**:
    1.  Verifica integridade do `ai-manifest.json` (Kernel Registry).
    2.  Verifica se as regras da IDE (ex: `.cursorrules`) conhecem o diretório `.ai-doc`.
    3.  Apresenta o **Action Space Principal** se tudo estiver OK.

### 2.2. O Manifesto (`ai-manifest.json`)
*   **Função**: Arquivo JSON que atua como registro central de caminhos, aliases e configurações de comportamento do sistema. Evita hardcoding de caminhos nas Actions.

---

## 3. Arquitetura de Dados: FileSystem Semântico

A estrutura de arquivos é desenhada para ser interpretada sem a necessidade de ler o conteúdo ("Read-Free Metadata").

### 3.1. Protocolo de Nomenclatura
O padrão `TYPE--CONTEXT--NAME` segmenta a informação para indexação rápida.

*   **TYPE** (O que é?):
    *   `ACTION`: Fluxos executáveis.
    *   `CONCEPT`: Definições teóricas.
    *   `TASK`: Unidades de trabalho.
    *   `TPL`: Modelos/Templates.
    *   `DOC`: Documentação estática.
*   **CONTEXT** (Onde se aplica?): `SYSTEM`, `BACKEND`, `FRONTEND`, `USER`, `INIT`.
*   **NAME** (Identificador): Slug único legível.

### 3.2. O Padrão "Dot-State" (Metadata Efêmero)
Sufixos mutáveis que indicam o estado de vida ou variante do arquivo.
Formato: `...NAME.status.variant.ext`

*   **Status**: `.draft`, `.active`, `.blocked`, `.done`, `.deprecated`.
*   **Variantes**: `.v2`, `.lite`, `.full`.

> **Exemplo**: `TASK--BACKEND--auth-refactor.active.md`
> *A IA sabe, apenas listando a pasta, que esta é a tarefa atual, sem abrir o arquivo.*

---

## 4. Arquitetura de Execução: Actions & Spaces

### 4.1. Action Spaces (O Conceito de Menus)
Para evitar alucinação ou paralisia de decisão, criamos "Locais de Descanso" (Hubs) que funcionam como menus de navegação.

*   **Estrutura**:
    *   `ACTION--SPACE--root.md`: O saguão principal.
    *   **Navegação**: Links claros para Sub-Spaces (ex: `ACTION--SPACE--docs.md`, `ACTION--SPACE--scaffold.md`).
    *   **Contexto**: Define o "modo de operação" do agente naquele espaço.

### 4.2. "Smart Tools" (Anatomia de uma Action)
Cada arquivo `ACTION--...md` é um script de linguagem natural estruturado como uma função de software.

**Estrutura Obrigatória de uma Action:**
1.  **Frontmatter/Metadata**: ID, versão, descrição curta.
2.  **Contexto & Propósito**: "Por que esta action existe?"
3.  **Pré-requisitos (Inputs)**: O que o agente precisa ter/saber antes de começar.
4.  **Protocolo de Execução (Steps)**:
    *   Passos atômicos, numerados e lógicos.
    *   Comandos exatos a serem executados.
    *   Verificações de segurança (Checkpoints).
5.  **Critérios de Sucesso (Output)**: Como saber se acabou.
6.  **Auto-Correção**: "Se o erro X acontecer, faça Y".

---

## 5. Gestão de Conhecimento e Herança

### 5.1. Herança de Templates
Evita repetição de código em documentação.

*   **Extends**: Um template pode herdar a estrutura base de outro.
    *   *Ex*: `TPL--TASK--bugfix.md` estende `TPL--TASK--generic.md`.
*   **Injects**: Injeção de blocos específicos (ex: Checklists de Segurança) em templates variados.

### 5.2. Catálogo de Conceitos
A pasta `concepts/` serve como a "Memória de Longo Prazo" do sistema. Actions complexas devem referenciar conceitos em vez de reexplicá-los.

---

## 6. Roadmap de Implementação

1.  [x] **Concept Definition**: RFC v3 e Naming Protocol definidos.
2.  [x] **Bootstrapping**: `ACTION--INIT--bootstrap-system.md` criado.
3.  [ ] **Kernel Core**: Criar `ai-manifest.json` e `ACTION--SPACE--root.md`.
4.  [ ] **Migration**: Renomear templates e actions antigas para o novo padrão.
5.  [ ] **Tooling**: Atualizar scripts JS para ler o novo padrão de nomes.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

