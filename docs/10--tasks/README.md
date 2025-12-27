> 🍞 **Caminho**: [Home](../README.md) > Gestão de Tarefas (Kanban)

# 📋 Gestão de Tarefas (Kanban)

**Sistema de organização de fluxo de trabalho baseado em arquivos para rastreamento de progresso.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: Gerência de Projetos
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Tipo](https://img.shields.io/badge/Tipo-Processo-blue?style=flat-square)

## 📂 Visão Geral
Esta pasta funciona como um quadro Kanban baseado em sistema de arquivos. Ela organiza o fluxo de trabalho do desenvolvimento, permitindo rastrear o que está sendo planejado, o que está em execução e o que foi concluído.

## 📑 Conteúdo

### 🌊 Fluxo de Trabalho (Workflow)

| Estágio | Diretório | Descrição |
| :--- | :--- | :--- |
| **1. Novas** | **[📂 55--new](55--new/README.md)** | Tarefas que entraram no backlog mas ainda não foram iniciadas. Especificações de features, bugs reportados ou débitos técnicos. |
| **2. Em Andamento** | **[📂 33--in-dev](33--in-dev/README.md)** | Tarefas ativamente sendo trabalhadas. **WIP Limit**: Mantenha poucas tarefas aqui para foco. |
| **3. Concluídas** | **[📂 77--done](77--done/README.md)** | Tarefas finalizadas, testadas e mergeadas. Histórico de entregas. |

> 💡 **Dica**: Use os templates oficiais em `../doc-templates/` para criar novos cards de tarefa.

## 🤝 Convenções desta Pasta

*   **Nomenclatura de Arquivos**: Use IDs numéricos ou datas para ordenar.
    *   Exemplo: `TASK-123-nome-da-feature.md`.
*   **Templates**: Sempre use os templates oficiais localizados em `../doc-templates/`.
*   **Atomicidade**: Cada arquivo deve representar uma unidade de trabalho entregável.

## 🔗 Links Relacionados
*   [Templates de Tarefas](../doc-templates/03-task-feature.md)
*   [Templates de Bugs](../doc-templates/06-bug-error.md)
*   [Manual Técnico](../40--tech-manual/README.md)
