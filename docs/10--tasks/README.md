# Gestão de Tarefas (Kanban)

## 📂 Visão Geral
Esta pasta funciona como um quadro Kanban baseado em sistema de arquivos. Ela organiza o fluxo de trabalho do desenvolvimento, permitindo rastrear o que está sendo planejado, o que está em execução e o que foi concluído.

## 📑 Conteúdo

### 🌊 Fluxo de Trabalho (Workflow)

#### 1. [Novas Tarefas (`55--new`)](55--new/README.md)
Tarefas que entraram no backlog mas ainda não foram iniciadas.
*   Aqui residem as especificações de features, bugs reportados ou débitos técnicos identificados.
*   Use o template `03-task-feature.md` ou `06-bug-error.md` para criar arquivos aqui.

#### 2. [Em Desenvolvimento (`33--in-dev`)](33--in-dev/README.md)
Tarefas que estão ativamente sendo trabalhadas neste momento.
*   **Regra**: Idealmente, poucas tarefas devem estar aqui simultaneamente (WIP Limit) para garantir foco.
*   Ao iniciar uma tarefa, mova o arquivo de `55--new` para cá.

#### 3. [Concluídas (`77--done`)](77--done/README.md)
Tarefas finalizadas, testadas e mergeadas.
*   Serve como um histórico de "o que foi feito".
*   Periodicamente, tarefas muito antigas podem ser arquivadas ou consolidadas no Changelog.

## 🤝 Convenções desta Pasta
*   **Nomenclatura de Arquivos**: Use IDs numéricos ou datas para ordenar. Ex: `TASK-123-nome-da-feature.md`.
*   **Templates**: Sempre use os templates oficiais localizados em `../doc-templates/`.
*   **Atomicidade**: Cada arquivo deve representar uma unidade de trabalho entregável.

## 🔗 Links Relacionados
*   [Templates de Tarefas](../doc-templates/03-task-feature.md)
*   [Templates de Bugs](../doc-templates/06-bug-error.md)
