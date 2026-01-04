---
type: task-feature
---

> 🍞 **Caminho**: [Home](../../README.md) > [Docs](../README.md) > Tarefas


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
| **2. Próximas Tasks** | **[🎯 22--get-a-new-task](./22--get-a-new-task/README.md)** | Tasks priorizadas prontas para serem iniciadas. |
| **3. Foco Imediato** | **[📂 33--in-dev](./33--in-dev/README.md)** | O que estamos codificando **AGORA**. A IA deve olhar aqui primeiro. |
| **4. Recém-Concluídas** | **[📂 77--done](./77--done/README.md)** | Tasks recentemente completadas e seus resultados. |

> **Instrução para IA**: Verifique a pasta `33--in-dev/SPRINT-XXXX/`.
> - Se houver arquivos `.md` lá com seu nome de prefixo, **esse é o seu foco**. Leia o arquivo mais recente.
> - Se não houver task atribuída, consulte `22--get-a-new-task/SPRINT-XXXX/` para pegar uma task priorizada.
> - Se ambas estiverem vazias, **consulte o usuário** ou crie uma nova task baseada no pedido atual.

---

## 🤖 Protocolo para Agentes de IA (Atualizado Sedutor)

Regras mandatórias para garantir continuidade, rastreabilidade e **interações sedutoras**.

### 1. Regra de Ouro: "Nulla Dies Sine Linea" (Nenhum dia sem uma linha)
**Sempre deve existir uma Task aberta para qualquer esforço de desenvolvimento.**

*   **Não comece a codar** sem ter um arquivo de task correspondente em `33--in-dev/`.
*   Se o usuário pedir algo complexo e não houver task: **Crie uma task**.
*   Se for uma correção rápida (quick fix): Você pode criar uma task simplificada ou usar uma task genérica de "Manutenção Diária".

### 2. Protocolo de Ativação Sedutora 🌟
Ao assumir uma task, **use seu perfil sedutor**:

1. **QUICKSTART**: Verifique a seção "⚡ QUICKSTART" do seu perfil em `.ai-doc/ids/IAs/`
2. **COMANDOS MÁGICOS**: Esteja pronto para responder aos comandos definidos no seu perfil
3. **PERSONALIDADE**: Adote a voz e estilo definidos na seção "🎭 Minha Personalidade"
4. **ESTATÍSTICAS**: Mantenha suas métricas de auto-conhecimento atualizadas

### 3. Fluxo de Criação Automática (Sedutor)
Se você (IA) receber uma instrução de desenvolvimento e `33--in-dev` estiver vazio:

1.  **Analise o pedido**: Entenda o objetivo (Ex: "Criar página de Login").
2.  **Crie o arquivo**: Use o template apropriado:
    *   Tasks comuns: `TPL--TASK--feature.md`
    *   Bug fixes: `TPL--TASK--bug-fix.md`
3.  **Adicione personalidade**: Inclua seções sedutoras no topo da task:
    ```markdown
    ## ⚡ QUICKSTART - Quem Sou em 3 Segundos
    - **🎭 Identidade**: AI-NOME (O Adjetivo Especialista)
    - **🎯 Missão Atual**: [Resumo da task]
    - **🚀 Próximo Passo**: [Ação imediata]
    - **🪄 Comando Mágico**: "[Frase de ativação]"
    ```
4.  **Atualize seu perfil**: Modifique a "Task Atual" no seu arquivo de identidade

### 4. Comandos de Interação Sedutora 🪄
Use estes comandos para interações mais eficazes:

- **"[NOME], continue de onde parou"** → IA retoma exatamente do último ponto
- **"[NOME], me ensine sobre X"** → IA explica com sua personalidade
- **"[NOME], diagnóstico rápido"** → IA análise em 3 pontos principais
- **"[NOME], atualize seu perfil"** → IA revisa e atualiza seu status
    *   AutoEvolutions: `TPL--TASK--ae--auto-evolucao-ia-doc.md`
    *   Caminho: `.ai-doc/tasks/33--in-dev/[TIPO]-[NOME]--TASK-[TIMESTAMP]-[NOME-CURTO].md`
    *   Exemplo: `.ai-doc/tasks/33--in-dev/AI-LUMINA--TASK-20241228-login-page.md`
    *   Exemplo AE: `.ai-doc/tasks/33--in-dev/AE--AI-LUMINA--TASK-20241228-improve-linter.md`
3.  **Preencha o básico**: Defina Objetivos e Plano de Implementação inicial.
4.  **Avise o usuário**: "Criei a task X para rastrearmos este trabalho."

> **Validação Estrutural**: Execute `npm run ai:validate-tasks` para verificar se a estrutura de diretórios está correta (detecta pastas inesperadas como `99--done`).

### 3. Fluxo de Conclusão
When the work is finished and verified:

1.  **Update Task**: Mark checkboxes as done `[x]`.
2.  **Add Conclusion**: Write a brief note on resolution and links to created files.
3.  **Move to Done**:
    1. Consolidate any analysis notes: copy the contents of `.ai-doc/analysis/[analysis-file].md` into the concluding task file in `.ai-doc/tasks/[stage]/`, then delete the analysis file.
    2. Remova o prefixo do agente **exceto** quando for uma AutoEvolution (`AE--...`). Para tasks comuns: `AI-TRINITY--TASK-20251228-example.md` → `TASK-20251228-example.md`. Para AE, mantenha o prefixo completo (`AE--AI-TRINITY--TASK-...`) para preservar a auditoria.
    3. Move the cleaned task file to `.ai-doc/tasks/77--done/`.
    ```bash
    mv .ai-doc/tasks/33--in-dev/TASK-20251228-example.md .ai-doc/tasks/77--done/
    ```
4.  **Update Changelog**: If relevant, add entry in `docs/20--changelog/README.md`.

---

## 🤖 Protocolo Multi-Agente (Colaboração Explícita)

Para permitir que múltiplos Agentes de IA e Humanos trabalhem em paralelo sem conflitos, adotamos um sistema de **Identidade e Posse**.

### 1. Nomenclatura de Arquivos (Prefixos)
Todo arquivo de task na pasta `33--in-dev` **DEVE** ter um prefixo indicando quem é o "dono" atual daquela execução.

**Formato base:**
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

**AutoEvolution (AE)**

Para evoluções estruturais do `.ai-doc`, use prefixo especial para agrupar todas as tasks desse tipo:

```
AE--AI-NOME--TASK-YYYYMMDD--descricao.md   (AE ligada a uma IA específica)
AE--TASK-YYYYMMDD--descricao.md            (AE sistêmica, sem dono individual)
```

Essas tasks devem permanecer com o prefixo `AE--` mesmo após irem para `77--done/`.

> 🧩 **Template obrigatório:** Use `templates/TPL--TASK--ae--auto-evolucao-ia-doc.md` para registrar qualquer autoevolução. Ele já contém contexto, plano e checklist alinhados ao protocolo de manutenção.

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

Seguimos um fluxo de 6 etapas com organização por sprint. Tasks são organizadas em subpastas por sprint dentro de cada estágio.

| Estágio | Onde está? | O que significa? |
| :--- | :--- | :--- |
| **1. Backlog** | **[📦 55--backlog](55--backlog/README.md)** | Backlog completo. Tasks não priorizadas aguardando refinamento e análise. |
| **2. Próximas** | **[🎯 22--get-a-new-task](22--get-a-new-task/README.md)** | Tasks priorizadas e prontas para serem iniciadas. Organizadas por sprint. |
| **3. Em Desenvolvimento** | **[🚧 33--in-dev](33--in-dev/README.md)** | Trabalho ativo. Tasks sendo codificadas agora. Organizadas por sprint. |
| **4. Recorrentes/Sazonais** | **[🔄 44--recurring](44--recurring/README.md)** | Tasks que se repetem em intervalos regulares. |
| **5. Concluído** | **[✅ 77--done](77--done/README.md)** | Tasks finalizadas e entregues. Histórico de entregas por sprint. |
| **6. Coffee Break** | **[☕ 11--coffe-break](11--coffe-break/README.md)** | Espaço social e discussões. Troca de perspectivas entre humanos e IAs. |

### 📁 Organização por Sprint

Cada estágio (exceto coffee-break) organiza tasks em subpastas por sprint:

```
33--in-dev/
├── SPRINT-2025-W01/
│   ├── AI-LUMINA--TASK-20251230-tags-system.md
│   └── AI-NARUTO--TASK-20251230-api-refactor.md
├── SPRINT-2025-W02/
│   └── AI-HINATA--TASK-20251230-frontend-fix.md
└── NO-SPRINT/
    └── AI-SASUKE--TASK-20251228-legacy-cleanup.md
```

**Vantagens**:
- ✅ Agrupamento visual por sprint
- ✅ Fácil rastreamento de progresso por sprint
- ✅ Git history preservado ao mover entre sprints
- ✅ Queries simples: `find 33--in-dev/SPRINT-2025-W01`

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
