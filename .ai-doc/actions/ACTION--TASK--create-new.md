---
type: action
---

# 📝 Protocolo: Criar Nova Task

> **ID**: `NOVA-TASK`
> **Objetivo**: Guiar o Agente de IA na criação de uma nova task de desenvolvimento seguindo os padrões do projeto.
> **Contexto**: O usuário deseja iniciar um trabalho novo.

---

## 🤖 Instruções para o Agente de IA

Ao ser acionado para criar uma nova task, siga este fluxo rigorosamente:

### 1. 📋 Coleta de Dados (Entrevista)

Pergunte ao usuário as seguintes informações (uma pergunta por vez ou em bloco, conforme a preferência do usuário):

1.  **Título da Task**: Um nome curto e descritivo (ex: "Implementar Login Social").
2.  **Objetivo Principal**: O que deve ser alcançado?
3.  **Persona (Opcional)**: Qual IA deve assumir a task?
    *   *Instrução*: Leia a pasta `docs/10--tasks/11--coffe-break/identifications/` e liste as opções disponíveis enumeradas uma abaixo da outra (ex: 1. Naruto, 2. Sasuke...).
    *   *Opção Extra*: Adicione uma última opção "Criar Nova IA" (Se escolhida, sugira executar a action `CRIAR IA NOVA`).
    *   *Sugestão*: Se não informado, sugira com base no tipo da task (ex: Sasuke para Backend/Segurança).
4.  **Tipo de Task**: Feature, Bugfix, Refactor, Test, Docs?

### 2. 🕵️ Verificação de Duplicidade e Contexto

Antes de criar o arquivo, verifique se a task já existe ou se há material de análise prévio:

1.  **Busca**: Pesquise por palavras-chave do título/objetivo em toda a pasta `docs/10--tasks/`.
2.  **Cenário A: Encontrado em Backlog ou Análises**
    *   **Onde**: `docs/80--analyses-wip/*` (procure por arquivos com 'analise' no nome ou em `docs/00--backlog/` se existir).
    *   **Ação**: **NÃO CRIE** um arquivo duplicado se for apenas uma evolução direta.
    *   **Procedimento**:
        1.  Crie a nova task normalmente (passo 3).
        2.  **Copie** todo o conteúdo útil do arquivo de análise/backlog encontrado.
        3.  Insira esse conteúdo em uma nova seção na nova task chamada `## 📚 Contexto Herdado (Análise/Backlog)`.
        4.  (Opcional) Marque o arquivo original como "Migrado para [Link da Nova Task]" ou mova-o para uma pasta de arquivo se apropriado.
        5.  Delete o arquivo de origem (se for um arquivo temporário ou obsoleto).

3.  **Cenário B: Encontrado em New, In-Dev ou Done**
    *   *Onde*: `55--new`, `33--in-dev`, `77--done`.
    *   *Ação*: **NÃO CRIE** um novo arquivo.
    *   *Procedimento*:
        1.  Leia o arquivo existente.
        2.  Compare o objetivo da nova solicitação com o conteúdo atual.
        3.  **Se for o mesmo escopo**: Atualize o arquivo existente (adicione novas instruções, checklists ou atualize o status).
        4.  **Se for uma extensão**: Adicione uma nova seção `## 🔄 Atualização {DATA}` com os novos requisitos.
        5.  **Se o arquivo existente estiver "Done" mas a tarefa voltou**: Mova-o de volta para `33--in-dev` (ou `55--new`), atualize o status no Frontmatter e adicione as novas pendências.

### 3. �️ Mapeamento de Contexto (Obrigatório)

Durante a criação da task, você **DEVE** buscar conexões em todo o projeto e adicionar as seguintes seções ao corpo do arquivo:

```markdown
## 🗺️ Mapa de Contexto do Projeto

**📚 Documentação Relacionada:**
- [Título do Doc](caminho) - *Breve explicação da relação*

**🔬 Análises Prévias:**
- [Título da Análise](caminho) - *Link para análise se houver*

**📋 Tasks Relacionadas:**
- [ID/Nome Task](caminho) (Status: In-Dev) - *O que tem a ver?*

**💻 Arquivos de Código Principais (Foco):**
- [Nome do Arquivo](caminho) - *O que é?*
- [Nome do Arquivo](caminho) - *O que é?*
```

### 4. � Definição de Caminho

Se a task não existir (ou for criada a partir de backlog/análise), defina o nome do arquivo:

*   **Padrão**: `docs/10--tasks/33--in-dev/AI-{PERSONA}--TASK-{YYYYMMDD}--{TIPO-TASK}--{TITULO-SLUG}.md`
*   **Exemplo**: `docs/10--tasks/33--in-dev/AI-SASUKE--TASK-20251228--feature--implementar-login-social.md`
*   **Exemplo**: `docs/10--tasks/33--in-dev/AI-SAKURA--TASK-20251228--bugfix--corrigir-bug-login.md`
*   **Exemplo**: `docs/10--tasks/33--in-dev/AI-JIRAYA--TASK-20251228--test--corrigir-teste-de-login.md`

### 5. 📄 Geração do Arquivo

Crie o arquivo usando o template padrão de tasks (`.ai-doc/templates/TPL--TASK--feature.md` ou equivalente).

**Conteúdo Obrigatório no Frontmatter:**
```yaml
---
type: task
status: in_progress
priority: medium
owner: AI-{PERSONA} ({USER_NAME})
start_date: {YYYY-MM-DD}
---
```

**Seções Obrigatórias:**
1.  **Contexto**: Resumo do objetivo.
2.  **Mapa de Contexto**: As 4 seções mapeadas no passo 3.
3.  **Passo a Passo (Checklist)**: Quebre a task em passos atômicos.
4.  **Definição de Pronto (DoD)**: Critérios para finalizar.

### 6. 🚀 Próximos Passos

Após criar o arquivo:
1.  Confirme a criação para o usuário com o link do arquivo.
2.  Pergunte: *"Deseja que eu comece a executar o primeiro item do checklist agora?"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

