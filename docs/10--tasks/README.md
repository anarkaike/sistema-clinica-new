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
2.  **Crie o arquivo**: Use o template `docs/doc-templates/03-task-feature.md`.
    *   Caminho: `docs/10--tasks/33--in-dev/TASK-[TIMESTAMP]-[NOME-CURTO].md`
    *   Exemplo: `docs/10--tasks/33--in-dev/TASK-20241228-login-page.md`
3.  **Preencha o básico**: Defina Objetivos e Plano de Implementação inicial.
4.  **Avise o usuário**: "Criei a task X para rastrearmos este trabalho."

### 3. Fluxo de Conclusão
Quando o trabalho for finalizado e verificado:

1.  **Atualize a Task**: Marque os checkboxes como concluídos `[x]`.
2.  **Adicione Conclusão**: Escreva uma breve nota sobre como foi resolvido e links para arquivos criados.
3.  **Mova para Done**:
    ```bash
    mv docs/10--tasks/33--in-dev/TASK-XXX.md docs/10--tasks/77--done/
    ```
4.  **Atualize o Changelog**: Se relevante, adicione entrada em `docs/20--changelog/README.md`.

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
| **2. Fazendo** | **[📂 33--in-dev](33--in-dev/README.md)** | O canteiro de obras. Tarefas que estão ativamente sendo codificadas. **Nota:** Tente manter poucas coisas aqui para não perder o foco. |
| **3. Feito** | **[📂 77--done](77--done/README.md)** | O troféu. Tarefas finalizadas, testadas e mergeadas. Nosso histórico de vitórias. Lembre-se de atualizar o **[Changelog](../20--changelog/README.md)**. |

---

## 🤝 Como criar uma tarefa?

Não saia criando arquivos aleatórios. Siga o padrão para mantermos a ordem:

1.  **Use o Template**: Copie o modelo em `../doc-templates/03-task-feature.md`.
2.  **Nomeie Direito**: Use IDs numéricos ou datas para ordenar (ex: `TASK-123-criar-login.md`).
3.  **Seja Atômico**: Uma tarefa deve ser uma unidade entregável. Não crie uma tarefa "Refazer o sistema inteiro".

---

<div align="center">
  <small>Alpha Clinic Docs • Gestão de Tarefas</small>
</div>
