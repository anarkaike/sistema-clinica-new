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
    *   *Instrução*: Liste as opções via `npm run ai:list-ids` (SSoT: `.ai-doc/data/identity/identities.json`).
    *   *Opção Extra*: Adicione uma última opção "Criar Nova IA" (Se escolhida, sugira executar a action `CRIAR IA NOVA`).
    *   *Sugestão*: Se não informado, sugira com base no tipo da task (ex: Sasuke para Backend/Segurança).
4.  **Tipo de Task**: Feature, Bugfix, Refactor, Test, Docs?

### 2. 🕵️ Verificação de Duplicidade e Contexto

1. **Busca**: Pesquise por palavras-chave do título/objetivo na fila ativa (`.ai-doc/data/tasks/`).
2. **Cenário A: Encontrado em análises/backlog histórico**
   - **Onde**: `.ai-doc/data/analysis/findings/` ou `docs/99--tmps/contexts/...`.
   - **Procedimento**:
     1. Crie o novo arquivo (passo 3) apenas se for uma evolução real.
     2. Copie o conteúdo útil para a seção `## 📚 Contexto Herdado`.
     3. Referencie a origem nos links e arquive o arquivo antigo, se aplicável.
3. **Cenário B: Já existe task ativa igual**
   - *Onde*: na própria fila `.ai-doc/data/tasks/`.
   - *Ação*: **não crie duplicado**.
   - *Procedimento*:
     1. Abra o arquivo existente.
     2. Se for o mesmo escopo, atualize frontmatter/checklist e registre a nova iteração com `## 🔄 Atualização {DATA}`.
     3. Se estava `done` mas voltou, apenas reabra (status `in_progress`) mantendo o mesmo arquivo.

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

### 4. 🗂️ Definição de Caminho

Fila única ⇒ o arquivo fica diretamente em `.ai-doc/data/tasks/`.

* **Padrão**: `.ai-doc/data/tasks/AI-{PERSONA}--TASK-{YYYYMMDD}-{slug}.md`
* **Slug**: derive do título em minúsculas com `-` (sem `--tipo--`).
* **Exemplos**:
  * `.ai-doc/data/tasks/AI-SASUKE--TASK-20260104-login-social.md`
  * `.ai-doc/data/tasks/AI-SAKURA--TASK-20260104-bug-login.md`
  * Para desenvolvedor humano: `DEV-JUNIO--TASK-20260104-ajuste-relatorio.md`

### 5. 📄 Geração do Arquivo

Use o template `.ai-doc/ai-modules/___tasks/template.md` com os campos exigidos pela fila única:

```yaml
---
type: task-{feature|bug|analysis|ae}
title: {Título descritivo}
description: {Resumo curto}
owner: AI-{PERSONA}
status: in_progress
priority: medium
start_date: {YYYY-MM-DD}
links:
  - label: ClickUp
    url: https://app.clickup.com/...
---
```

**Seções Obrigatórias:**
1.  **Contexto**: Resumo do objetivo.
2.  **Mapa de Contexto**: As 4 seções mapeadas no passo 3.
3.  **Passo a Passo (Checklist)**: Quebre a task em passos atômicos.
4.  **Definição de Pronto (DoD)**: Critérios para finalizar.

### 6. 🚀 Próximos Passos

Após criar o arquivo:
1. Confirme a criação com o caminho completo e link relevante.
2. Pergunte: *"Deseja que eu assuma esta task agora ou deixo livre na fila?"*
3. Registre no Coffee Break, se fizer sentido, quem pegou a task e qual o foco inicial.
