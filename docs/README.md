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
Para os engenheiros de software de plantão, preparamos um **[manual técnico completo](40--tech-manual/README.md)**. Nele, dissecamos nossa **[arquitetura e padrões](40--tech-manual/20--project-architecture-patterns/README.md)**, explicamos como funciona o **[backend](40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)** e o **[frontend](40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)**, e detalhamos nossa estratégia de **[multi-tenancy](40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**.

### 📅 O que tem pra fazer?
Quer colocar a mão na massa? Nosso **[quadro de tarefas](10--tasks/README.md)** funciona como um Kanban. Você pode ver o que estamos **[desenvolvendo agora](10--tasks/33--in-dev/README.md)**, o que está na fila de **[novidades](10--tasks/55--new/README.md)** e o que já foi **[concluído](10--tasks/77--done/README.md)**.

### 👥 Como o usuário usa isso?
Às vezes a gente esquece, mas tem gente de verdade usando o sistema! O **[manual do usuário](30--user-manual/README.md)** explica as funcionalidades do ponto de vista de quem opera a clínica, cobrindo desde **[fluxos principais](30--user-manual/33--flows/README.md)** até detalhes de cada tela.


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

---


## 📂 Detalhamento por Diretório

Explorando a documentação pasta por pasta para você não perder nenhum detalhe.

### [`00--intro`](00--intro/) (Introdução)
Aqui você encontra a base de tudo. Comece pelo [README](00--intro/README.md) para ter uma visão geral. Entenda a persona e o tom do nosso agente de IA em [ai-agent-tone.md](00--intro/ai-agent-tone.md) e confira os protocolos de manutenção da documentação em [ai-agents-maintenance.md](00--intro/ai-agents-maintenance.md). As regras técnicas e instruções para o sistema MCP estão em [ai-agents-mcp-instructions.md](00--intro/ai-agents-mcp-instructions.md), enquanto o guia visual de UI/UX para agentes está em [ai-agents-ui-guide.md](00--intro/ai-agents-ui-guide.md).

### [`10--tasks`](10--tasks/) (Tarefas)
Focado na gestão do projeto e fluxo de trabalho. O [README](10--tasks/README.md) explica como operamos. Você pode acompanhar as tarefas em desenvolvimento na pasta [33--in-dev](10--tasks/33--in-dev/), ver o backlog e novas ideias em [55--new](10--tasks/55--new/) e consultar o histórico de itens entregues em [77--done](10--tasks/77--done/).

### [`20--changelog`](20--changelog/) (Mudanças)
O registro histórico da evolução do sistema. O arquivo [README](20--changelog/README.md) centraliza as notas de versão, releases e atualizações importantes.

### [`30--user-manual`](30--user-manual/) (Manual do Usuário)
Documentação voltada para o usuário final do sistema. O índice principal está no [README](30--user-manual/README.md). Novos usuários devem começar pelo guia de primeiros passos em [00--getting-started.md](30--user-manual/00--getting-started.md). Para fluxos de uso específicos e detalhados, consulte a pasta [33--flows](30--user-manual/33--flows/).

### [`40--tech-manual`](40--tech-manual/) (Manual Técnico)
O coração da documentação para desenvolvedores. Inicie pelo [README](40--tech-manual/README.md).
*   **Padrões Gerais**: Definições de [Nomenclatura](40--tech-manual/00--nomenclatura.md) e o guia de [Internacionalização (i18n)](40--tech-manual/i18n.md).
*   **Arquitetura**: A pasta [20--project-architecture-patterns](40--tech-manual/20--project-architecture-patterns/) ([README](40--tech-manual/20--project-architecture-patterns/README.md)) detalha nossos padrões, divididos em subpastas: [backend-patterns](40--tech-manual/20--project-architecture-patterns/backend-patterns/), [database-patterns](40--tech-manual/20--project-architecture-patterns/database-patterns/), [frontend-patterns](40--tech-manual/20--project-architecture-patterns/frontend-patterns/) e [tests-patterns](40--tech-manual/20--project-architecture-patterns/tests-patterns/).
*   **Entidades**: O Dicionário de Dados fica em [40--entities](40--tech-manual/40--entities/) ([README](40--tech-manual/40--entities/README.md)). Inclui guias como [11--new-entity-guide.md](40--tech-manual/40--entities/11--new-entity-guide.md) e a lista de páginas em [22--entity-page-list.md](40--tech-manual/40--entities/22--entity-page-list.md). A pasta [entities](40--tech-manual/40--entities/entities/) detalha cada Model: [Anamnesis](40--tech-manual/40--entities/entities/anamnesis.entity.md), [Appointment](40--tech-manual/40--entities/entities/appointment.entity.md), [Business](40--tech-manual/40--entities/entities/business.entity.md), [Business Unit](40--tech-manual/40--entities/entities/business_unit.entity.md), [Doc](40--tech-manual/40--entities/entities/doc.entity.md), [Lookup](40--tech-manual/40--entities/entities/lookup.entity.md), [Market Vertical](40--tech-manual/40--entities/entities/market_vertical.entity.md), [Membership](40--tech-manual/40--entities/entities/membership.entity.md), [Module](40--tech-manual/40--entities/entities/module.entity.md), [Notification](40--tech-manual/40--entities/entities/notification.entity.md), [Patient](40--tech-manual/40--entities/entities/patient.entity.md), [Permission](40--tech-manual/40--entities/entities/permission.entity.md), [Plan](40--tech-manual/40--entities/entities/plan.entity.md), [Role](40--tech-manual/40--entities/entities/role.entity.md), [Sale](40--tech-manual/40--entities/entities/sale.entity.md), [Sale Item](40--tech-manual/40--entities/entities/sale_item.entity.md), [Service](40--tech-manual/40--entities/entities/service.entity.md), [Service Package](40--tech-manual/40--entities/entities/service_package.entity.md), [Taxonomy](40--tech-manual/40--entities/entities/taxonomy.entity.md), [Transaction](40--tech-manual/40--entities/entities/transaction.entity.md), [User Professional](40--tech-manual/40--entities/entities/user_professional.entity.md), [Users](40--tech-manual/40--entities/entities/users.entity.md) e [Work Schedule](40--tech-manual/40--entities/entities/work_schedule.entity.md).
*   **DevOps**: Infraestrutura e deploy são cobertos em [50--devops](40--tech-manual/50--devops/) ([README](40--tech-manual/50--devops/README.md)), incluindo o blueprint do Render em [render-blueprint.md](40--tech-manual/50--devops/render-blueprint.md).
*   **Suporte**: Erros conhecidos estão em [60--known-errors](40--tech-manual/60--known-errors/) ([README](40--tech-manual/60--known-errors/README.md)) e débitos técnicos em [80--backlog](40--tech-manual/80--backlog/) ([README](40--tech-manual/80--backlog/README.md)).

### [`55--tech-stack`](55--tech-stack/) (Tecnologias)
Explicação detalhada de cada ferramenta da nossa stack. Veja o [README](55--tech-stack/README.md) geral.
*   **Backend**: [Laravel](55--tech-stack/laravel.md), [PHP](55--tech-stack/php.md), [Sanctum](55--tech-stack/laravel-sanctum.md), [Orion](55--tech-stack/laravel-orion.md), [MailerSend](55--tech-stack/mailersend.md), [Flysystem S3](55--tech-stack/flysystem-s3.md).
*   **Frontend**: [Vue.js](55--tech-stack/vue.md), [TypeScript](55--tech-stack/typescript.md), [Inertia](55--tech-stack/inertia.md), [Tailwind CSS](55--tech-stack/tailwind-css.md), [Ant Design Vue](55--tech-stack/ant-design-vue.md), [Pinia](55--tech-stack/pinia.md), [TanStack Query](55--tech-stack/tanstack-query.md), [Vee-Validate/Zod](55--tech-stack/vee-validate-zod.md), [ApexCharts](55--tech-stack/apexcharts.md), [FullCalendar](55--tech-stack/fullcalendar.md), [Day.js](55--tech-stack/dayjs.md).
*   **Dados & QA**: [PostgreSQL](55--tech-stack/postgresql.md), [Redis](55--tech-stack/redis.md), [Playwright](55--tech-stack/playwright.md), [Vitest](55--tech-stack/vitest.md), [PHPUnit](55--tech-stack/phpunit.md).

### [`70--external`](70--external/) (Externos)
Recursos e referências externas ao projeto. Contém o [README](70--external/README.md) e arquivos auxiliares como a collection do Postman [EvolutionAPI.postman_collection.json](70--external/EvolutionAPI.postman_collection.json).

### [`80--analyses-wip`](80--analyses-wip/) (Análises em Progresso)
Área de trabalho para análises técnicas e planejamentos. Comece pelo [README](80--analyses-wip/README.md).
Inclui planos de melhoria ([MELHORIAS-README.md](80--analyses-wip/MELHORIAS-README.md), [PLANO-ACAO-MELHORIAS.md](80--analyses-wip/PLANO-ACAO-MELHORIAS.md), [PLANO-ACAO-RESUMO.md](80--analyses-wip/PLANO-ACAO-RESUMO.md)) e relatórios de lacunas ([O_QUE_FALTA.md](80--analyses-wip/O_QUE_FALTA.md), [RELATORIO-ENTIDADES-INCOMPLETAS.md](80--analyses-wip/RELATORIO-ENTIDADES-INCOMPLETAS.md), [RELATORIO-PADROES-E-LACUNAS.md](80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md)).
Também contém análises de cobertura de testes específicas: [Business/Unit](80--analyses-wip/analise-cobertura-business-businessunit.md), [Lookup](80--analyses-wip/analise-cobertura-testes-lookup.md), [API Keys](80--analyses-wip/analise-testes-api-keys.md), [Service Categories](80--analyses-wip/analise-testes-service-categories.md) (e seu [relatório](80--analyses-wip/relatorio-cobertura-service-categories.md)) e [Service Packages](80--analyses-wip/TESTES-FALTANTES-SERVICE-PACKAGES.md).

### [`90--legacies`](90--legacies/) (Legado)
Acervo histórico do projeto. [README](90--legacies/README.md).
*   **Histórico**: A pasta [history](90--legacies/history/) contém diagramas antigos ([DATABASE_ERD.md](90--legacies/history/DATABASE_ERD.md)), análises de segurança ([MULTI_TENANT_SECURITY.md](90--legacies/history/MULTI_TENANT_SECURITY.md)), seeders ([SEEDERS.md](90--legacies/history/SEEDERS.md)) e tabelas ([TABELAS_MULTI_TENANT.md](90--legacies/history/TABELAS_MULTI_TENANT.md)).
*   **Sistema React Antigo**: A pasta [legacy-system-react](90--legacies/legacy-system-react/) preserva dumps SQL ([Schema](90--legacies/legacy-system-react/0000_baseline_schema.sql), [RLS](90--legacies/legacy-system-react/0001_baseline_rls.sql), [Seeds](90--legacies/legacy-system-react/0002_baseline_seeds.sql), [Objects](90--legacies/legacy-system-react/0003_database_objects.sql), [Demo](90--legacies/legacy-system-react/0004_expand_demo_schedules.sql)) e definições TypeScript ([schema.ts](90--legacies/legacy-system-react/schema.ts)).

### [`99--tmps`](99--tmps/) (Temporários)
Arquivos temporários e descartáveis. [README](99--tmps/README.md) e configurações efêmeras como [theme.json](99--tmps/theme.json).

### [`doc-templates`](doc-templates/) (Modelos)
Templates padronizados para manter a consistência da documentação. [README](doc-templates/README.md).
Modelos disponíveis: [Readme de Pasta](doc-templates/00-folder-readme.md), [Entidade](doc-templates/01-entity.md), [Padrão Técnico](doc-templates/02-tech-pattern.md), [Tarefa/Feature](doc-templates/03-task-feature.md), [RFC/Análise](doc-templates/04-analysis-rfc.md), [Guia do Usuário](doc-templates/05-user-guide.md), [Bug/Erro](doc-templates/06-bug-error.md), [Regra de Negócio](doc-templates/07-business-rule.md) e [Item de Stack](doc-templates/08-tech-stack-item.md).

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
                - [`anamnesis.entity.md`](40--tech-manual/40--entities/entities/anamnesis.entity.md): Fichas de Anamnese.
                - [`appointment.entity.md`](40--tech-manual/40--entities/entities/appointment.entity.md): Agendamentos e Consultas.
                - [`business.entity.md`](40--tech-manual/40--entities/entities/business.entity.md): Clínicas (Tenants).
                - [`business_unit.entity.md`](40--tech-manual/40--entities/entities/business_unit.entity.md): Unidades de Negócio.
                - [`doc.entity.md`](40--tech-manual/40--entities/entities/doc.entity.md): Documentos e Arquivos (GED).
                - [`lookup.entity.md`](40--tech-manual/40--entities/entities/lookup.entity.md): Tabelas Auxiliares e Dicionários.
                - [`market_vertical.entity.md`](40--tech-manual/40--entities/entities/market_vertical.entity.md): Segmentos de Mercado.
                - [`membership.entity.md`](40--tech-manual/40--entities/entities/membership.entity.md): Vínculo Usuário-Clínica.
                - [`module.entity.md`](40--tech-manual/40--entities/entities/module.entity.md): Módulos do Sistema.
                - [`notification.entity.md`](40--tech-manual/40--entities/entities/notification.entity.md): Notificações do Sistema.
                - [`patient.entity.md`](40--tech-manual/40--entities/entities/patient.entity.md): Pacientes.
                - [`permission.entity.md`](40--tech-manual/40--entities/entities/permission.entity.md): Permissões de Acesso.
                - [`plan.entity.md`](40--tech-manual/40--entities/entities/plan.entity.md): Planos e Assinaturas SaaS.
                - [`role.entity.md`](40--tech-manual/40--entities/entities/role.entity.md): Papéis de Usuário.
                - [`sale.entity.md`](40--tech-manual/40--entities/entities/sale.entity.md): Vendas e Orçamentos.
                - [`sale_item.entity.md`](40--tech-manual/40--entities/entities/sale_item.entity.md): Itens de Venda.
                - [`service.entity.md`](40--tech-manual/40--entities/entities/service.entity.md): Serviços Oferecidos.
                - [`service_package.entity.md`](40--tech-manual/40--entities/entities/service_package.entity.md): Pacotes de Serviços.
                - [`taxonomy.entity.md`](40--tech-manual/40--entities/entities/taxonomy.entity.md): Categorias e Classificações.
                - [`transaction.entity.md`](40--tech-manual/40--entities/entities/transaction.entity.md): Transações Financeiras.
                - [`user_professional.entity.md`](40--tech-manual/40--entities/entities/user_professional.entity.md): Profissionais de Saúde.
                - [`users.entity.md`](40--tech-manual/40--entities/entities/users.entity.md): Usuários do Sistema.
                - [`work_schedule.entity.md`](40--tech-manual/40--entities/entities/work_schedule.entity.md): Escalas de Trabalho.
        - **[`50--devops/`](40--tech-manual/50--devops/)** _(Infraestrutura)_
            - [`README.md`](40--tech-manual/50--devops/README.md): Visão geral de DevOps.
            - [`render-blueprint.md`](40--tech-manual/50--devops/render-blueprint.md): Configuração de Deploy no Render.
        - **[`60--known-errors/`](40--tech-manual/60--known-errors/)** _(Base de Conhecimento)_
            - [`README.md`](40--tech-manual/60--known-errors/README.md): Soluções para erros conhecidos.
        - **[`80--backlog/`](40--tech-manual/80--backlog/)** _(Débitos Técnicos)_
            - [`README.md`](40--tech-manual/80--backlog/README.md): Lista de melhorias e débitos técnicos.
    - **[`55--tech-stack/`](55--tech-stack/)** _(Pilha Tecnológica)_
        - [`README.md`](55--tech-stack/README.md): Visão geral das tecnologias utilizadas.
        - [`ant-design-vue.md`](55--tech-stack/ant-design-vue.md): Biblioteca de Componentes UI.
        - [`apexcharts.md`](55--tech-stack/apexcharts.md): Biblioteca de Gráficos.
        - [`dayjs.md`](55--tech-stack/dayjs.md): Manipulação de Datas e Horas.
        - [`flysystem-s3.md`](55--tech-stack/flysystem-s3.md): Armazenamento de Arquivos (S3).
        - [`fullcalendar.md`](55--tech-stack/fullcalendar.md): Componente de Calendário.
        - [`inertia.md`](55--tech-stack/inertia.md): Protocolo de Monólito Moderno.
        - [`laravel.md`](55--tech-stack/laravel.md): Framework PHP Backend.
        - [`laravel-orion.md`](55--tech-stack/laravel-orion.md): API REST e JSON-API.
        - [`laravel-sanctum.md`](55--tech-stack/laravel-sanctum.md): Autenticação SPA/API.
        - [`mailersend.md`](55--tech-stack/mailersend.md): Serviço de Envio de Emails.
        - [`php.md`](55--tech-stack/php.md): Linguagem de Programação Backend.
        - [`phpunit.md`](55--tech-stack/phpunit.md): Framework de Testes Backend.
        - [`pinia.md`](55--tech-stack/pinia.md): Gerenciamento de Estado Global.
        - [`playwright.md`](55--tech-stack/playwright.md): Testes End-to-End (E2E).
        - [`postgresql.md`](55--tech-stack/postgresql.md): Sistema de Banco de Dados Relacional.
        - [`redis.md`](55--tech-stack/redis.md): Cache e Filas em Memória.
        - [`tailwind-css.md`](55--tech-stack/tailwind-css.md): Framework CSS Utilitário.
        - [`tanstack-query.md`](55--tech-stack/tanstack-query.md): Gerenciamento de Estado de Servidor.
        - [`typescript.md`](55--tech-stack/typescript.md): Superset Tipado de JavaScript.
        - [`vee-validate-zod.md`](55--tech-stack/vee-validate-zod.md): Validação de Formulários e Schemas.
        - [`vitest.md`](55--tech-stack/vitest.md): Runner de Testes Unitários Frontend.
        - [`vue.md`](55--tech-stack/vue.md): Framework JavaScript Reativo.
    - **[`70--external/`](70--external/)** _(Recursos Externos)_
        - [`README.md`](70--external/README.md): Links e referências externas.
        - [`EvolutionAPI.postman_collection.json`](70--external/EvolutionAPI.postman_collection.json): Collection Postman da API de Mensagens.
    - **[`80--analyses-wip/`](80--analyses-wip/)** _(Análises em Progresso)_
        - [`README.md`](80--analyses-wip/README.md): Índice de análises e rascunhos.
        - [`MELHORIAS-README.md`](80--analyses-wip/MELHORIAS-README.md): Propostas de melhoria para documentação.
        - [`O_QUE_FALTA.md`](80--analyses-wip/O_QUE_FALTA.md): Lista de pendências identificadas.
        - [`PLANO-ACAO-MELHORIAS.md`](80--analyses-wip/PLANO-ACAO-MELHORIAS.md): Plano de ação para refatoração.
        - [`PLANO-ACAO-RESUMO.md`](80--analyses-wip/PLANO-ACAO-RESUMO.md): Resumo executivo de melhorias.
        - [`RELATORIO-ENTIDADES-INCOMPLETAS.md`](80--analyses-wip/RELATORIO-ENTIDADES-INCOMPLETAS.md): Relatório de cobertura de docs.
        - [`RELATORIO-PADROES-E-LACUNAS.md`](80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md): Análise de conformidade com padrões.
        - [`TESTES-FALTANTES-SERVICE-PACKAGES.md`](80--analyses-wip/TESTES-FALTANTES-SERVICE-PACKAGES.md): Lacunas de teste em pacotes.
        - [`analise-cobertura-business-businessunit.md`](80--analyses-wip/analise-cobertura-business-businessunit.md): Análise de cobertura de testes.
        - [`analise-cobertura-testes-lookup.md`](80--analyses-wip/analise-cobertura-testes-lookup.md): Análise de testes de lookup.
        - [`analise-testes-api-keys.md`](80--analyses-wip/analise-testes-api-keys.md): Análise de segurança de API Keys.
        - [`analise-testes-service-categories.md`](80--analyses-wip/analise-testes-service-categories.md): Análise de categorias de serviço.
        - [`relatorio-cobertura-service-categories.md`](80--analyses-wip/relatorio-cobertura-service-categories.md): Relatório final de cobertura.
    - **[`90--legacies/`](90--legacies/)** _(Legado)_
        - [`README.md`](90--legacies/README.md): Documentação de sistemas e códigos antigos.
        - **[`history/`](90--legacies/history/)**: Histórico de banco de dados e decisões.
            - [`DATABASE_ERD.md`](90--legacies/history/DATABASE_ERD.md): Diagrama ER de versões anteriores.
            - [`MULTI_TENANT_SECURITY.md`](90--legacies/history/MULTI_TENANT_SECURITY.md): Análise da segurança multi-tenant legada.
            - [`SEEDERS.md`](90--legacies/history/SEEDERS.md): Histórico de estratégias de seeders.
            - [`TABELAS_MULTI_TENANT.md`](90--legacies/history/TABELAS_MULTI_TENANT.md): Estrutura de tabelas legadas.
        - **[`legacy-system-react/`](90--legacies/legacy-system-react/)**: Dump e schemas do sistema antigo em React.
            - [`0000_baseline_schema.sql`](90--legacies/legacy-system-react/0000_baseline_schema.sql): Schema base SQL.
            - [`0001_baseline_rls.sql`](90--legacies/legacy-system-react/0001_baseline_rls.sql): Row Level Security (RLS) SQL.
            - [`0002_baseline_seeds.sql`](90--legacies/legacy-system-react/0002_baseline_seeds.sql): Seeds base SQL.
            - [`0003_database_objects.sql`](90--legacies/legacy-system-react/0003_database_objects.sql): Objetos de banco SQL.
            - [`0004_expand_demo_schedules.sql`](90--legacies/legacy-system-react/0004_expand_demo_schedules.sql): Expansão de agendamentos demo SQL.
            - [`schema.ts`](90--legacies/legacy-system-react/schema.ts): Schema TypeScript do sistema legado.
    - **[`99--tmps/`](99--tmps/)** _(Temporários)_
        - [`README.md`](99--tmps/README.md): Área de arquivos temporários e descartáveis.
        - [`theme.json`](99--tmps/theme.json): Configuração de tema temporária.
    - **[`doc-templates/`](doc-templates/)** _(Modelos de Documentação)_
        - [`README.md`](doc-templates/README.md): Guia de uso dos templates.
        - [`00-folder-readme.md`](doc-templates/00-folder-readme.md): Template para README de diretório.
        - [`01-entity.md`](doc-templates/01-entity.md): Template para documentação de Entidade.
        - [`02-tech-pattern.md`](doc-templates/02-tech-pattern.md): Template para Padrão Técnico.
        - [`03-task-feature.md`](doc-templates/03-task-feature.md): Template para Tarefa ou Feature.
        - [`04-analysis-rfc.md`](doc-templates/04-analysis-rfc.md): Template para RFC ou Análise Técnica.
        - [`05-user-guide.md`](doc-templates/05-user-guide.md): Template para Guia do Usuário.
        - [`06-bug-error.md`](doc-templates/06-bug-error.md): Template para Relatório de Bug/Erro.
        - [`07-business-rule.md`](doc-templates/07-business-rule.md): Template para Regra de Negócio.
        - [`08-tech-stack-item.md`](doc-templates/08-tech-stack-item.md): Template para Item de Stack Tecnológica.
---

<div align="center">
  <small>Documentação mantida com 💜 pelo time Alpha Clinic</small>
</div>