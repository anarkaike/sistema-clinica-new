# 🔄 Tasks Recorrentes/Sazonais

Esta pasta contém tasks que se repetem em intervalos regulares (diárias, semanais, mensais) ou são sazonais (ex: relatório trimestral).

## Características
- **Recorrência**: Definida por campo `recurrence` no frontmatter (ex: `daily`, `weekly`, `monthly`)
- **Execução Automatizada**: Podem ser acionadas por scripts ou workflows
- **Histórico**: Mantido na própria task (não movida para `77--done`)

## Como Usar
1. Crie a task em `44--recurring` com o campo `recurrence`
2. Implemente lógica de recorrência no script correspondente
3. Atualize a task com cada execução
