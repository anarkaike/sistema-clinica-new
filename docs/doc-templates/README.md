---
title: Templates de Documentação
subtitle: Guia de Estilo e Modelos
description: Templates padrão para manter a consistência, clareza e padronização visual em toda a documentação do projeto.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../README.md) > Templates

# 🎨 Templates de Documentação

Esta pasta contém templates padrão (Markdown) para manter a consistência na documentação do projeto. O objetivo é garantir que todos os documentos compartilhem a mesma estrutura visual e cognitiva.

> [!TIP]
> **Como Usar**: Copie o código fonte ("raw") do template desejado e cole no seu novo arquivo. Preencha as seções entre colchetes `[...]`.
>
> 🤖 **Para Agentes de IA**: Ao preencher estes templates, siga o [Guia de Tom e Estilo](../00--intro/ai-agent-tone.md). Seja amigável, educativo e claro.

## 📦 Templates Disponíveis

### 1. Estruturais
*   **[Folder README](00-folder-readme.md)** (`00-folder-readme.md`): Use como `README.md` na raiz de novas pastas para explicar o conteúdo e convenções.

### 2. Técnicos
*   **[Entidade](01-entity.md)** (`01-entity.md`): Para documentar novas tabelas/models do sistema (Backend + Frontend).
*   **[Padrão Técnico](02-tech-pattern.md)** (`02-tech-pattern.md`): Para registrar decisões de arquitetura, padrões de código ou novas bibliotecas.

### 3. Gestão & Processos
*   **[Tarefa/Feature](03-task-feature.md)** (`03-task-feature.md`): Para especificar novas tarefas na pasta `10--tasks`.
*   **[Análise/RFC](04-analysis-rfc.md)** (`04-analysis-rfc.md`): Para investigações complexas, debugs profundos ou propostas de mudança (Request for Comments) na pasta `80--analyses-wip`.

### 4. Usuário Final
*   **[Guia do Usuário](05-user-guide.md)** (`05-user-guide.md`): Para criar manuais e tutoriais de uso do sistema na pasta `30--user-manual`.

### 5. Qualidade & Manutenção
*   **[Bug Report](06-bug-error.md)** (`06-bug-error.md`): Padronização para reporte de erros, bugs e falhas.
*   **[Regra de Negócio](07-business-rule.md)** (`07-business-rule.md`): Para documentar regras de negócio complexas, critérios de aceitação e exceções. Ideal para ser referenciado por tarefas e entidades.
*   **[Teste Automatizado](09-automated-test.md)** (`09-automated-test.md`): Template para documentar arquivos de teste (Unit, Feature, E2E) e seus cenários.

### 6. Socialização
*   **[Identificação Pessoal](10-identification.md)** (`10-identification.md`): Para perfis pessoais de humanos e agentes de IA no projeto.
*   **[Espaço Social](11-space.md)** (`11-space.md`): Para salas de conversa e colaboração informal.

## 🚀 Como Usar

1.  Escolha o template adequado para o seu documento.
2.  Copie o conteúdo "raw" do arquivo `.md`.
3.  Cole no seu novo arquivo.
4.  Preencha as seções entre colchetes `[...]` e remova as instruções que não se aplicam.
