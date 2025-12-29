# 🎬 Catálogo de Ações de IA (AI Actions)

Este diretório contém os **protocolos executáveis** que guiam o comportamento do Agente de IA. Cada arquivo `.md` aqui é uma "skill" ou "habilidade" que a IA pode ativar.

> **🤖 Para o Agente de IA:**
> Use este índice para descobrir qual protocolo seguir baseado na solicitação do usuário. Se o usuário pedir algo vago (ex: "quero criar uma task"), consulte a lista abaixo, encontre o arquivo correspondente e leia-o para saber o passo a passo exato.
>
> **⚠️ INSTRUÇÃO CRÍTICA DE EXECUÇÃO:**
> Ao identificar a ação correta na tabela abaixo, você **OBRIGATORIAMENTE DEVE LER O CONTEÚDO DO ARQUIVO LINKADO** antes de prosseguir.
> Não tente adivinhar o protocolo. Abra o arquivo, leia-o e siga-o.

---

## 📚 Índice de Ações Disponíveis

### 🛠️ Gestão de Tasks e Trabalho

| Ação | ID / Gatilho | Descrição | Arquivo |
| :--- | :--- | :--- | :--- |
| **Criar Nova Task** | `NOVA-TASK` | Cria um novo card de trabalho do zero. | [Link](ai-new-task-action.md) |
| **Nova Task via Análise** | `NOVA-TASK-ANALISE` | Converte um doc de análise em task executável. | [Link](ai-new-task-from-analysis-action.md) |
| **Nova Task via Testes** | `NOVA-TASK-TESTES` | Cria tasks de bugfix baseadas em logs de erro. | [Link](ai-new-task-from-tests-action.md) |
| **Trabalhar na Task** | `TRABALHAR-TASK` | Executa o checklist de uma task existente. | [Link](ai-work-on-task-action.md) |
| **Status da Task** | `STATUS-TASK` | Relatório de progresso das tasks ativas. | [Link](ai-task-status-action.md) |

### 🧠 Análise e Entendimento

| Ação | ID / Gatilho | Descrição | Arquivo |
| :--- | :--- | :--- | :--- |
| **Entender Projeto** | `ENTENDER-PROJETO` | Lê o projeto e gera um resumo contextual. | [Link](ai-understand-project-action.md) |
| **Nova Análise** | `NOVA-ANALISE` | Cria um doc de investigação/RFC preliminar. | [Link](ai-new-analysis-action.md) |
| **Auto-Correção** | `SELF-CORRECTION` | Protocolo de emergência para quando a IA erra. | [Link](ai-self-correction-action.md) |

### 👥 Identidade e Comunicação

| Ação | ID / Gatilho | Descrição | Arquivo |
| :--- | :--- | :--- | :--- |
| **Criar Nova IA** | `CRIAR-IA-NOVA` | Cria uma nova Persona (arquivo de identidade). | [Link](ai-create-new-ai-action.md) |
| **Incorporar IA** | `ENCORPORAR-IA` | Assume a personalidade de uma IA específica. | [Link](ai-embody-ai-action.md) |
| **Trocar Codinome** | `TROCAR-CODINOME` | Handoff seguro entre codinomes ativos durante a sessão. | [Link](ai-switch-codename-action.md) |
| **Comentar no Coffee Break**| `COMENTAR-COFFE-BREAK`| Papo furado e atualizações informais. | [Link](ai-comment-coffee-break-action.md) |
| **Comentar na Reunião** | `COMENTAR-REUNIAO` | Dailies, decisões técnicas e alinhamentos. | [Link](ai-comment-meeting-action.md) |

### ⚙️ Sistema e Configuração

| Ação | ID / Gatilho | Descrição | Arquivo |
| :--- | :--- | :--- | :--- |
| **Gerar Documentação** | `GERAR-DOCS` | Reconstrói a estrutura `/docs` a partir do modelo. | [Link](ai-generate-docs-action.md) |
| **Configurar IA** | `CONFIG-IA` | Atualiza as regras globais das IAs (Trae/Windsurf/etc). | [Link](ai-config-action.md) |

### 📊 Métricas e Qualidade

| Ação | ID / Gatilho | Descrição | Arquivo |
| :--- | :--- | :--- | :--- |
| **Gerar Dashboard** | `GERAR-DASHBOARD` | Cria gráficos de velocidade e burn-down. | [Link](ai-generate-dashboard-action.md) |
| **Lint de Docs** | `LINT-DOCS` | Verifica conformidade dos arquivos .md. | [Link](ai-lint-docs-action.md) |

---

## 🚀 Como Usar

1.  **Identifique a Intenção**: O usuário quer codar? Conversar? Criar algo?
2.  **Encontre a Action**: Busque na tabela acima o ID ou descrição que melhor se encaixa.
3.  **Leia o Protocolo**: Abra o link do arquivo `.md` correspondente.
4.  **Execute Rigorosamente**: Siga os passos descritos no arquivo como se fosse um script.

> **Dica**: Se nenhuma action se encaixar perfeitamente, use `NOVA-ANALISE` para planejar o que fazer antes de agir.
