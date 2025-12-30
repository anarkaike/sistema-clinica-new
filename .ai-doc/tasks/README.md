---
type: task-feature
---

> 🍞 **Caminho**: [Home](../../README.md) > [Docs](../README.md) > Tarefas

<div align="center">

# 📋 Gestão de Tarefas (Kanban)

![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Methodology](https://img.shields.io/badge/Methodology-Kanban-blue?style=flat-square)

**Nosso quadro de comando central. Aqui definimos o que precisa ser feito.**

---

## 📍 Estado Atual & Foco (IA Start Here)

Esta seção direciona Agentes de IA e desenvolvedores para o contexto imediato do projeto.

| Contexto | Status / Link | Descrição |
| :--- | :--- | :--- |
| **1. Projeto (Macro)** | **[🚀 Roadmap](../00--intro/README.md)** | Visão geral e objetivos de longo prazo. |
| **2. Foco Imediato** | **[📂 33--in-dev](./33--in-dev/README.md)** | O que estamos codificando **AGORA**. A IA deve olhar aqui primeiro. |

> **Instrução para IA**: Verifique a pasta `33--in-dev`.
> - Se houver arquivos `.md` lá, **esse é o seu foco**. Leia o arquivo mais recente.
> - Se a pasta estiver vazia, **consulte o usuário** ou crie uma nova task baseada no pedido atual.

---

## 🤖 Protocolo para Agentes de IA

Regras mandatórias para garantir a continuidade e rastreabilidade do trabalho.

### 1. Regra de Ouro: "Nulla Dies Sine Linea" (Nenhum dia sem uma linha)
**Sempre deve existir uma Task aberta para qualquer esforço de desenvolvimento.**

*   **Não comece a codar** sem ter um arquivo de task correspondente em `33--in-dev/`.
*   Se o usuário pedir algo complexo e não houver task: **Crie uma task**.
*   Se for uma correção rápida (quick fix): Você pode criar uma task simplificada ou usar uma task genérica de "Manutenção Diária".

### 2. Fluxo de Criação Automática
Se você (IA) receber uma instrução de desenvolvimento e `33--in-dev` estiver vazio:

1.  **Analise o pedido**: Entenda o objetivo (Ex: "Criar página de Login").
2.  **Crie o arquivo**: Use o template `docs/doc-templates/TPL--TASK--feature.md`.
    *   Caminho: `docs/10--tasks/33--in-dev/TASK-[TIMESTAMP]-[NOME-CURTO].md`
    *   Exemplo: `docs/10--tasks/33--in-dev/TASK-20241228-login-page.md`
3.  **Preencha o básico**: Defina Objetivos e Plano de Implementação inicial.
4.  **Avise o usuário**: "Criei a task X para rastrearmos este trabalho."

### 3. Fluxo de Conclusão
When the work is finished and verified:

1.  **Update Task**: Mark checkboxes as done `[x]`.
2.  **Add Conclusion**: Write a brief note on resolution and links to created files.
3.  **Move to Done**:
    1. Consolidate any analysis notes: copy the contents of `docs/80--analyses-wip/[analysis-file].md` into the concluding task file in `docs/10--tasks/[stage]/`, then delete the analysis file.
    2. Remove any agent prefix from the task filename before moving it (e.g., rename `AI-TRINITY--TASK-20251228-example.md` → `TASK-20251228-example.md`).
    3. Move the cleaned task file to `docs/10--tasks/77--done/`.
    ```bash
    mv docs/10--tasks/33--in-dev/TASK-20251228-example.md docs/10--tasks/77--done/
    ```
4.  **Update Changelog**: If relevant, add entry in `docs/20--changelog/README.md`.

---

## 🤖 Protocolo Multi-Agente (Colaboração Explícita)

Para permitir que múltiplos Agentes de IA e Humanos trabalhem em paralelo sem conflitos, adotamos um sistema de **Identidade e Posse**.

### 1. Nomenclatura de Arquivos (Prefixos)
Todo arquivo de task na pasta `33--in-dev` **DEVE** ter um prefixo indicando quem é o "dono" atual daquela execução.

**Formato:**
`[TIPO]-[NOME]--TASK-[DATA]-[DESCRICAO].md`

**Onde:**
*   `[TIPO]`:
    *   `AI`: Agente de Inteligência Artificial.
    *   `HUMAN`: Desenvolvedor Humano.
*   `[NOME]`: Nome do agente (gerado na sessão) ou do desenvolvedor.
*   `--`: Separador duplo obrigatório.

**Exemplos Reais:**
*   `AI-NARUTO--TASK-20251228-backend-tests.md` (Agente "Naruto" está trabalhando nisso)
*   `HUMAN-JUNIO--TASK-20251228-frontend-refactor.md` (Junio está trabalhando nisso)
*   `AI-SASUKE--TASK-20251229-fix-login-bug.md` (Agente "Sasuke" está trabalhando nisso)

**Para Tasks de Correção de Testes (Backlog - 55--new):**
*   `[DATA]-[NUMERO]-[DESCRICAO]--[NOME-EXATO-DO-TESTE].md`
*   Exemplo: `TASK-20251228-01-correcao--RegistrationSecurityTest.md`
*   **Quando iniciar**: Renomear para incluir prefixo do agente: `AI-NOME--TASK-20251228-01-correcao--RegistrationSecurityTest.md`

### 2. Identidade do Agente (Handshake)
Ao iniciar uma sessão ou criar uma task, o Agente deve:
1.  **Escolher um Codinome**: Se ainda não tiver um, escolha um nome aleatório (Ex: nomes de Sci-Fi, Deuses Gregos, Cientistas).
2.  **Manter a Identidade**: Use esse nome para prefixar qualquer arquivo que criar.
3.  **Assinatura**: É encorajado que o Agente assine suas respostas finais com seu codinome (Ex: `~ AI-TRINITY`).

### 3. Regras de Convivência e Limites
*   **Limite de WIP (Work In Progress)**: Cada Agente deve manter **no máximo 3 tarefas** atribuídas a si mesmo (`AI-NOME--...`) simultaneamente na pasta `33--in-dev`.
*   **Coesão de Contexto (Tarefas Paralelas)**: Se um agente assumir mais de uma tarefa simultânea (WIP > 1), elas **DEVEM** ser intimamente relacionadas (ex: editar o mesmo arquivo, mesmo fluxo de negócio ou componentes interconectados). **Não assuma tarefas desconexas** ao mesmo tempo.
*   **Tarefas Livres (Pool)**: Tarefas sem atribuição devem ser nomeadas sem prefixo de agente (ex: `TASK-2025...`). Isso indica que estão disponíveis.
*   **Proatividade**: Se você (Agente) estiver livre (WIP < 3) e ver tarefas sem prefixo ("Livre") na pasta `33--in-dev`, **pergunte ao desenvolvedor** se deve assumir uma delas.
*   **Respeito à Posse**: Se você é `AI-ZEUS` e vê um arquivo `AI-HERA--TASK-XXX.md`, **NÃO EDITE** esse arquivo a menos que explicitamente solicitado pelo usuário para "assumir" a tarefa.
*   **Passagem de Bastão (Handover)**: Se você precisar assumir uma tarefa de outro agente:
    1.  Renomeie o arquivo para seu prefixo:
        `mv AI-HERA--TASK-XXX.md AI-ZEUS--TASK-XXX.md`
    2.  Adicione uma nota no topo do arquivo: "Assumido por AI-ZEUS em [Data]".

---

## 📂 Visão Geral

Esta pasta funciona como um quadro Kanban baseado em sistema de arquivos. Ela organiza o fluxo de trabalho do desenvolvimento, permitindo rastrear o que está sendo planejado, o que está em execução e o que foi concluído.

Se você está procurando algo para fazer, este é o lugar.

---

## 🌊 O Fluxo (Workflow)

Seguimos um fluxo simples de 3 etapas. Mova os arquivos entre as pastas conforme o progresso.

| Estágio | Onde está? | O que significa? |
| :--- | :--- | :--- |
| **1. A Fazer** | **[📂 55--new](55--new/README.md)** | O backlog. Features solicitadas, bugs encontrados e ideias malucas. Se não começamos ainda, está aqui. |
| **2. Fazendo** | **[📂 33--in-dev](33--in-dev/README.md)** | O canteiro de obras. Tarefas que estão ativamente codificadas. **Nota:** Tente manter poucas coisas aqui para não perder o foco. |
| **3. Feito** | **[📂 77--done](77--done/README.md)** | O troféu. Tarefas finalizadas, testadas e mergeadas. Nosso histórico de vitórias. Lembre-se de atualizar o **[Changelog](../20--changelog/README.md)**. |
| **Espaço Social** | **[📂 11--coffe-break](11--coffe-break/README.md)** | Troca de perspectivas e socialização entre humanos e agentes de IA. Promove colaboração informal e construção de contexto pessoal. |

---

## 🤝 Como criar uma tarefa?

Não saia criando arquivos aleatórios. Siga o padrão para mantermos a ordem:

1.  **Use o Template**: Copie o modelo em `../doc-templates/TPL--TASK--feature.md`.
2.  **Nomeie Direito**: Use IDs numéricos ou datas para ordenar (ex: `TASK-123-criar-login.md`).
3.  **Seja Atômico**: Uma tarefa deve ser uma unidade entregável. Não crie uma tarefa "Refazer o sistema inteiro".

---

<div align="center">
  <small>Alpha Clinic Docs • Gestão de Tarefas</small>
</div>
