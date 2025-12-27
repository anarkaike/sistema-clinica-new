> 🍞 **Caminho**: [Home](../README.md) > Introdução e Visão Geral

# 📂 Introdução e Visão Geral

**Ponto de partida oficial para desenvolvedores e agentes de IA que interagem com o Sistema Clínica.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: Time de Documentação
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Público](https://img.shields.io/badge/Público-Todos-blue?style=flat-square)

---

## 🎯 Visão Geral

Esta pasta é o **"Hall de Entrada"** da documentação. Se você (humano ou IA) acabou de chegar, comece por aqui. Ela contém as diretrizes fundamentais, regras de interação para IA e o mapa completo do projeto.

## 📑 Conteúdo

### Documentos Principais

| Arquivo | Descrição |
| :--- | :--- |
| **[Instruções para Agentes de IA](ai-agents-ui-guide.md)** | 🚨 **Leitura Obrigatória para IA**. Define stack, regras de código, estilo e proibições. |
| **[Recomendações MCP](ai-agents-mcp-recommendations.md)** | Guia sobre como usar as ferramentas MCP (Model Context Protocol) disponíveis. |
| **[Instruções MCP](ai-agents-mcp-instructions.md)** | Prompt de sistema para configurar a IDE com as regras de MCP. |
| **[Índice Legado](legacy-index.md)** | 🏛️ Preservação histórica da estrutura antiga (útil para links quebrados). |

### 🤖 Para Agentes de IA

Se você é uma IA lendo isso:

1.  **Contexto Primeiro**: Leia `ai-agents-ui-guide.md` antes de gerar qualquer código e atualize o trecho recomendado em todos os arquivos de instruções para agentes das IDEs (Windsuft, TRAE, Cursor, etc).
2.  **Padrões**: Verifique a pasta `docs/doc-templates` antes de criar novos documentos. Siga o padrão de nomenclatura `XX-nome-pasta`.
3.  **Organização**: Use a estrutura de pastas numerada (`00`, `10`...) para manter a organização.

## 🤝 Convenções desta Pasta

*   Arquivos aqui devem ser de alto nível e aplicáveis a todo o projeto.
*   Prefira prefixos `00--` para garantir que esta pasta apareça primeiro.

---

## 🧭 Mapa Completo da Documentação

Abaixo você encontra links diretos para a documentação de todas as áreas do projeto, organizados hierarquicamente:

### 📋 Gestão e Planejamento
*   **[Gestão de Tarefas](../10--tasks/README.md)**: Kanban, backlog e tarefas prioritárias.
    *   [Em Desenvolvimento](../10--tasks/33--in-dev/README.md)
    *   [Novas Tarefas](../10--tasks/55--new/README.md)
    *   [Tarefas Concluídas](../10--tasks/77--done/README.md)
*   **[Changelog](../20--changelog/README.md)**: Registro cronológico de mudanças.

### 📖 Manuais
*   **[Manual do Usuário](../30--user-manual/README.md)**: Guias para o usuário final.
    *   [Primeiros Passos](../30--user-manual/00--getting-started.md)
    *   [Fluxos de Uso](../30--user-manual/33--flows/README.md)
*   **[Manual Técnico](../40--tech-manual/README.md)**: Documentação profunda para devs.
    *   [Arquitetura e Padrões](../40--tech-manual/20--project-architecture-patterns/README.md)
    *   [Entidades](../40--tech-manual/40--entities/README.md)
    *   [DevOps & Infra](../40--tech-manual/50--devops/README.md)
    *   [Erros Conhecidos](../40--tech-manual/60--known-errors/README.md)

### 📚 Referências e Análises
*   **[Documentação Externa](../70--external/README.md)**: APIs e manuais de terceiros.
*   **[Análises em Andamento (WIP)](../80--analyses-wip/README.md)**: Rascunhos e investigações.
*   **[Legado](../90--legacies/README.md)**: Arquivos do sistema antigo.
*   **[Templates de Documentação](../doc-templates/README.md)**: Modelos padrão.
