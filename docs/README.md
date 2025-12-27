> 🍞 **Caminho**: [Home](../README.md) > Documentação

<div align="center">

# 📘 Central de Conhecimento Alpha Clinic

![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Docs](https://img.shields.io/badge/Documentation-Up_to_Date-blue?style=flat-square)

</div>

---

## 👋 Olá, Dev!

Seja muito bem-vindo ao **Hub Central de Conhecimento** do nosso projeto. Se você caiu aqui, é porque quer entender como a mágica acontece, certo?

Este repositório não é apenas um amontoado de códigos; é um organismo vivo, e esta documentação é o seu mapa. Nós nos esforçamos para documentar **tudo** (ou quase tudo) para que você não precise adivinhar nada.

---

## 🗺️ Por onde começar?

A documentação é vasta, então aqui vai um roteiro sugerido dependendo do seu objetivo:

### 🚀 Sou novo aqui!
Se você acabou de chegar, o ideal é começar entendendo o **[básico e a visão geral](00--intro/README.md)** do projeto. Lá explicamos as regras da casa e como interagir com o código. Depois, dê uma olhada no nosso **[guia de primeiros passos](30--user-manual/00--getting-started.md)** para ver o sistema rodando.

### 🏗️ Quero entender a Arquitetura
Para os engenheiros de software de plantão, preparamos um **[manual técnico completo](40--tech-manual/README.md)**. Nele, dissecamos nossa **[arquitetura e padrões](40--tech-manual/20--project-architecture-patterns/README.md)**, explicamos como funciona o **[Backend Service Layer](40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)** e o **[Frontend Modular Monolith](40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**, e detalhamos nossa estratégia de **[Multi-Tenancy](40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**.

### 📅 O que tem pra fazer?
Quer colocar a mão na massa? Nosso **[quadro de tarefas](10--tasks/README.md)** funciona como um Kanban. Você pode ver o que estamos **[desenvolvendo agora](10--tasks/33--in-dev/README.md)**, o que está na fila de **[novidades](10--tasks/55--new/README.md)** e o que já foi **[concluído](10--tasks/77--done/README.md)**.

### 👥 Como o usuário usa isso?
Às vezes a gente esquece, mas tem gente de verdade usando o sistema! O **[Manual do Usuário](30--user-manual/README.md)** explica as funcionalidades do ponto de vista de quem opera a clínica, cobrindo desde **[fluxos principais](30--user-manual/33--flows/README.md)** até detalhes de cada tela.

> 🔗 **Veja também**:
> *   **[Manual Técnico](40--tech-manual/README.md)**: Detalhes de implementação.
> *   **[Stack Tecnológica](55--tech-stack/README.md)**: Ferramentas utilizadas.
> *   **[DevOps](40--tech-manual/50--devops/README.md)**: Deploy e infraestrutura.

---

### 🎨 Design System da Documentação

Para garantir consistência cognitiva, utilizamos "componentes" padronizados em nossos arquivos Markdown.

#### 1. Cabeçalho Padrão (Header)
Todo documento deve iniciar com breadcrumbs e título claro.

```markdown
> 🍞 **Caminho**: [Home](../../README.md) > [Seção Pai](../README.md) > Esta Página

# 🏷️ Título da Página (H1)

**Subtítulo descritivo em negrito que resume o objetivo do documento em uma frase.**

> 📅 **Última Atualização**: 2024-03-20 | 👤 **Autor**: Nome
```

#### 2. Blocos de Destaque (Admonitions)
Use a sintaxe de alertas do GitHub para hierarquizar a informação.

```markdown
> [!NOTE]
> **Nota**: Informações úteis, mas não críticas.
```

> [!NOTE]
> **Nota**: Informações úteis, mas não críticas.

```markdown
> [!TIP]
> **Dica**: Atalhos, sugestões de produtividade ou "pulo do gato".
```
> [!TIP]
> **Dica**: Atalhos, sugestões de produtividade ou "pulo do gato".

```markdown
> [!IMPORTANT]
> **Importante**: Informação crucial para o entendimento do tópico.
```
> [!IMPORTANT]
> **Importante**: Informação crucial para o entendimento do tópico.

```markdown
> [!WARNING]
> **Atenção**: Alerta sobre possíveis erros ou comportamentos inesperados.
````
> [!WARNING]
> **Atenção**: Alerta sobre possíveis erros ou comportamentos inesperados.

```markdown
> [!CAUTION]
> **Cuidado**: Atenção especial necessária.
``` 
> [!CAUTION]
> **Cuidado**: Atenção especial necessária.

> 🔗 **Veja também**:
> *   **[Templates de Documentação](doc-templates/README.md)**: Baixe os modelos Markdown prontos.
> *   **[Guia de UI para Agentes](00--intro/ai-agents-ui-guide.md)**: Regras visuais.

---

## 📂 Detalhamento por Diretório

Explorando a documentação pasta por pasta para você não perder nenhum detalhe.

### [`00--intro`](00--intro/) (Introdução)
Aqui você encontra a base de tudo. Comece pelo [README](00--intro/README.md) para ter uma visão geral. Entenda a persona e o tom do nosso **[Agente de IA](00--intro/ai-agent-tone.md)** e confira os protocolos de manutenção da documentação em **[Manutenção por IAs](00--intro/ai-agents-maintenance.md)**. As regras técnicas e instruções para o sistema **[MCP (Model Context Protocol)](00--intro/ai-agents-mcp-instructions.md)** estão detalhadas, enquanto o **[Guia Visual de UI/UX](00--intro/ai-agents-ui-guide.md)** define padrões para agentes.

### [`10--tasks`](10--tasks/) (Tarefas)
Focado na gestão do projeto e fluxo de trabalho. O **[README de Tarefas](10--tasks/README.md)** explica como operamos. Você pode acompanhar as tarefas em **[Desenvolvimento (WIP)](10--tasks/33--in-dev/README.md)**, ver o **[Backlog e Novas Ideias](10--tasks/55--new/README.md)** e consultar o histórico de itens **[Entregues](10--tasks/77--done/README.md)**.

### [`20--changelog`](20--changelog/) (Mudanças)
O registro histórico da evolução do sistema. O arquivo **[Changelog README](20--changelog/README.md)** centraliza as notas de versão, releases e atualizações importantes.

### [`30--user-manual`](30--user-manual/) (Manual do Usuário)
Documentação voltada para o usuário final do sistema. O índice principal está no **[Manual do Usuário](30--user-manual/README.md)**. Novos usuários devem começar pelo **[Guia de Primeiros Passos](30--user-manual/00--getting-started.md)**. Para fluxos de uso específicos e detalhados, consulte a pasta **[Fluxos (Flows)](30--user-manual/33--flows/README.md)**.

### [`40--tech-manual`](40--tech-manual/) (Manual Técnico)
O coração da documentação para desenvolvedores. Inicie pelo **[Manual Técnico](40--tech-manual/README.md)**.
*   **Padrões Gerais**: Definições de **[Nomenclatura](40--tech-manual/00--nomenclatura.md)** e o guia de **[Internacionalização (i18n)](40--tech-manual/i18n.md)**.
*   **Arquitetura**: A pasta **[Arquitetura e Padrões](40--tech-manual/20--project-architecture-patterns/README.md)** detalha nossos padrões, divididos em subpastas:*   **[Backend Patterns](40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)**: **[Controllers](40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)**, **[Services](40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**, **[Repositories](40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md)**.
    *   **[Database Patterns](40--tech-manual/20--project-architecture-patterns/database-patterns/README.md)**: **[Migrations](40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)**, Seeders, **[Multi-tenancy](40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**.
    *   **[Frontend Patterns](40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)**: **[Vue](55--tech-stack/vue.md)**, **[Pinia](55--tech-stack/pinia.md)**, Componentes.
    *   **[Test Patterns](40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**: Estratégias e padrões de Testes (**[Unitários](40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)**, **[E2E](40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md)**).Unitários, E2E.
*   **Entidades**: O Dicionário de Dados fica em **[Entidades](40--tech-manual/40--entities/README.md)**. Inclui guias como **[Criar Nova Entidade](40--tech-manual/40--entities/11--new-entity-guide.md)** e a **[Lista de Páginas](40--tech-manual/40--entities/22--entity-page-list.md)**. A pasta **[Entities Detail](40--tech-manual/40--entities/entities/)** detalha cada Model (Ex: **[Patient](40--tech-manual/40--entities/entities/patient.entity.md)**, **[Appointment](40--tech-manual/40--entities/entities/appointment.entity.md)**, **[Business](40--tech-manual/40--entities/entities/business.entity.md)**).
*   **DevOps**: Infraestrutura e deploy são cobertos em **[DevOps](40--tech-manual/50--devops/README.md)**, incluindo o **[Blueprint do Render](40--tech-manual/50--devops/render-blueprint.md)**.
*   **Suporte**: **[Erros Conhecidos](40--tech-manual/60--known-errors/README.md)** e **[Débitos Técnicos](40--tech-manual/80--backlog/README.md)**.

> 🔗 **Veja também**:
> *   **[Lookups e Enums](40--tech-manual/00--lookups.md)**: Tabelas auxiliares.
> *   **[Sync Endpoints](40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**: Estratégia Offline-First.

### [`55--tech-stack`](55--tech-stack/) (Tecnologias)
Explicação detalhada de cada ferramenta da nossa stack. Veja o **[Tech Stack README](55--tech-stack/README.md)** geral.
*   **Backend**: **[Laravel](55--tech-stack/laravel.md)**, **[PHP](55--tech-stack/php.md)**, **[Sanctum](55--tech-stack/laravel-sanctum.md)**, **[Orion](55--tech-stack/laravel-orion.md)**, **[MailerSend](55--tech-stack/mailersend.md)**, **[Flysystem S3](55--tech-stack/flysystem-s3.md)**.
*   **Frontend**: **[Vue.js](55--tech-stack/vue.md)**, **[TypeScript](55--tech-stack/typescript.md)**, **[Inertia](55--tech-stack/inertia.md)**, **[Tailwind CSS](55--tech-stack/tailwind-css.md)**, **[Ant Design Vue](55--tech-stack/ant-design-vue.md)**, **[Pinia](55--tech-stack/pinia.md)**, **[TanStack Query](55--tech-stack/tanstack-query.md)**, **[Vee-Validate/Zod](55--tech-stack/vee-validate-zod.md)**, **[ApexCharts](55--tech-stack/apexcharts.md)**, **[FullCalendar](55--tech-stack/fullcalendar.md)**, **[Day.js](55--tech-stack/dayjs.md)**.
*   **Dados & QA**: **[PostgreSQL](55--tech-stack/postgresql.md)**, **[Redis](55--tech-stack/redis.md)**, **[Playwright](55--tech-stack/playwright.md)**, **[Vitest](55--tech-stack/vitest.md)**, **[PHPUnit](55--tech-stack/phpunit.md)**.

### [`70--external`](70--external/) (Externos)
Recursos e referências externas ao projeto. Contém o **[README Externo](70--external/README.md)** e arquivos auxiliares como a collection do Postman.

### [`80--analyses-wip`](80--analyses-wip/) (Análises em Progresso)
Área de trabalho para análises técnicas e planejamentos. Comece pelo **[README de Análises](80--analyses-wip/README.md)**.
Inclui planos de melhoria (**[Melhorias README](80--analyses-wip/MELHORIAS-README.md)**, **[Plano de Ação](80--analyses-wip/PLANO-ACAO-MELHORIAS.md)**) e relatórios de lacunas (**[O Que Falta](80--analyses-wip/O_QUE_FALTA.md)**, **[Entidades Incompletas](80--analyses-wip/RELATORIO-ENTIDADES-INCOMPLETAS.md)**).

### [`90--legacies`](90--legacies/) (Legado)
Acervo histórico do projeto. **[README Legado](90--legacies/README.md)**.
*   **Histórico**: Diagramas antigos (**[ERD Database](90--legacies/history/DATABASE_ERD.md)**), análises de segurança e tabelas.
*   **Sistema React Antigo**: Dumps SQL e schemas do sistema anterior.

### [`99--tmps`](99--tmps/) (Temporários)
Arquivos temporários e descartáveis. **[README Temp](99--tmps/README.md)** e configurações efêmeras.

### [`doc-templates`](doc-templates/) (Modelos)
Templates padronizados para manter a consistência da documentação. **[README Templates](doc-templates/README.md)**.
Modelos disponíveis: **[Readme de Pasta](doc-templates/00-folder-readme.md)**, **[Entidade](doc-templates/01-entity.md)**, **[Padrão Técnico](doc-templates/02-tech-pattern.md)**, **[Tarefa/Feature](doc-templates/03-task-feature.md)**, **[RFC/Análise](doc-templates/04-analysis-rfc.md)**, **[Guia do Usuário](doc-templates/05-user-guide.md)**, **[Bug/Erro](doc-templates/06-bug-error.md)**.

---

## 🗺️ Mapa da Documentação

Abaixo, a estrutura completa em árvore da nossa documentação:

- **[`docs/`](../docs/)**
    - **[`00--intro/`](00--intro/)** _(Introdução e Guias Básicos)_
        - [`README.md`](00--intro/README.md): Visão geral, boas-vindas e primeiros passos na documentação.
        - [`ai-agent-tone.md`](00--intro/ai-agent-tone.md): Diretrizes de personalidade e tom para Agentes de IA.
        - [`ai-agents-maintenance.md`](00--intro/ai-agents-maintenance.md): Protocolos de manutenção e atualização da documentação por IAs.
        - [`ai-agents-mcp-instructions.md`](00--intro/ai-agents-mcp-instructions.md): Regras e instruções do sistema MCP (Model Context Protocol).
        - [`ai-agents-ui-guide.md`](00--intro/ai-agents-ui-guide.md): Guia de UI/UX e componentes visuais para desenvolvimento assistido.
    - **[`10--tasks/`](10--tasks/)** _(Gestão de Projetos e Kanban)_
        - [`README.md`](10--tasks/README.md): Explicação do fluxo de trabalho e gerenciamento de tarefas.
        - **[`33--in-dev/`](10--tasks/33--in-dev/)**: Tarefas atualmente em desenvolvimento (WIP).
        - **[`55--new/`](10--tasks/55--new/)**: Backlog, novas solicitações e ideias futuras.
        - **[`77--done/`](10--tasks/77--done/)**: Histórico de tarefas concluídas e entregues.
    - **[`20--changelog/`](20--changelog/)** _(Registro de Mudanças)_
        - [`README.md`](20--changelog/README.md): Histórico de versões, releases e atualizações do sistema.
    - **[`30--user-manual/`](30--user-manual/)** _(Documentação para Usuários Finais)_
        - [`README.md`](30--user-manual/README.md): Índice do manual do usuário.
        - [`00--getting-started.md`](30--user-manual/00--getting-started.md): Guia de primeiros passos para novos usuários.
        - **[`33--flows/`](30--user-manual/33--flows/)**: Documentação detalhada de fluxos de uso (ex: Agendamento).
    - **[`40--tech-manual/`](40--tech-manual/)** _(Manual Técnico e Arquitetura)_
        - [`README.md`](40--tech-manual/README.md): Visão geral técnica e mapa do manual técnico.
        - [`00--nomenclatura.md`](40--tech-manual/00--nomenclatura.md): Convenções de nomes para código, banco de dados e arquivos.
        - [`i18n.md`](40--tech-manual/i18n.md): Guia de Internacionalização e tradução.
        - **[`20--project-architecture-patterns/`](40--tech-manual/20--project-architecture-patterns/)** _(Padrões de Arquitetura)_
            - [`README.md`](40--tech-manual/20--project-architecture-patterns/README.md): Índice de padrões arquiteturais.
            - **[`backend-patterns/`](40--tech-manual/20--project-architecture-patterns/backend-patterns/)**: Padrões de Backend (Controllers, Services, Repositories).
            - **[`database-patterns/`](40--tech-manual/20--project-architecture-patterns/database-patterns/)**: Padrões de Banco de Dados (Migrations, Seeders, Multi-tenancy).
            - **[`frontend-patterns/`](40--tech-manual/20--project-architecture-patterns/frontend-patterns/)**: Padrões de Frontend (Vue, Pinia, Componentes).
            - **[`tests-patterns/`](40--tech-manual/20--project-architecture-patterns/tests-patterns/)**: Estratégias e padrões de Testes (Unitários, E2E).
        - **[`40--entities/`](40--tech-manual/40--entities/)** _(Dicionário de Dados)_
            - [`README.md`](40--tech-manual/40--entities/README.md): Índice e mapa de relacionamento das entidades.
            - [`11--new-entity-guide.md`](40--tech-manual/40--entities/11--new-entity-guide.md): Guia passo-a-passo para criar novas entidades.
            - [`22--entity-page-list.md`](40--tech-manual/40--entities/22--entity-page-list.md): Mapeamento de Entidades vs Páginas do Sistema.
            - **[`entities/`](40--tech-manual/40--entities/entities/)**: Documentação detalhada de cada entidade (Model).
        - **[`50--devops/`](40--tech-manual/50--devops/)** _(Infraestrutura)_
            - [`README.md`](40--tech-manual/50--devops/README.md): Guia de Infraestrutura e Deploy.
            - [`render-blueprint.md`](40--tech-manual/50--devops/render-blueprint.md): Configuração para Render.com.
        - **[`60--known-errors/`](40--tech-manual/60--known-errors/)** _(Erros Conhecidos)_
            - [`README.md`](40--tech-manual/60--known-errors/README.md): Base de conhecimento de erros e soluções.
    - **[`55--tech-stack/`](55--tech-stack/)** _(Tecnologias)_
        - [`README.md`](55--tech-stack/README.md): Índice de tecnologias.
        - [`laravel.md`](55--tech-stack/laravel.md): Framework Backend.
        - [`vue.md`](55--tech-stack/vue.md): Framework Frontend.
        - ... (e muitos outros)
