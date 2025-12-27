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

Nossa documentação segue uma **Filosofia de "Docs as Code"**, onde a documentação é tratada com o mesmo rigor e versionamento do código-fonte. O objetivo é reduzir a **Carga Cognitiva** de quem lê (seja um desenvolvedor júnior, sênior ou um Agente de IA), padronizando a estrutura visual e informacional.

#### 🧠 Filosofia & Estratégia
1.  **Single Source of Truth**: Se não está na doc, não existe "oficialmente".
2.  **Consistência Visual**: Todo arquivo do mesmo tipo deve ter a mesma "cara", facilitando o *scan* visual.
3.  **Navegabilidade**: Links cruzados ("Veja também") e Breadcrumbs são obrigatórios para evitar becos sem saída.
4.  **IA-Friendly**: Estruturas claras ajudam Agentes de IA a entenderem o contexto e recuperarem informações com precisão.
5.  **Padronização de Títulos**: Títulos devem ser claros e descritivos. Utilize âncoras (links com `#`) para referenciar seções específicas dentro dos documentos, facilitando a navegação direta.

---

#### 🧱 Componentes Globais
Estes elementos devem estar presentes em quase todos os arquivos para garantir a padronização.

##### 1. Cabeçalho de Navegação (Breadcrumbs)
Situa o leitor na árvore de diretórios e fornece links rápidos para retornar aos níveis superiores.
```markdown
> 🍞 **Caminho**: [Home](../../README.md) > [Seção Pai](../README.md) > Esta Página
```

##### 2. Metadados do Documento (Frontmatter-like)
Informações rápidas sobre a última atualização e responsabilidade.
```markdown
# 🏷️ Título da Página (H1)
**Subtítulo descritivo em negrito que resume o objetivo.**
> 📅 **Última Atualização**: 2024-03-20 | 👤 **Autor**: Nome
```

##### 3. Blocos de Destaque (Admonitions)
Use a sintaxe de alertas do GitHub para hierarquizar a informação.

*   `> [!NOTE]` (Nota): Informações neutras, contexto adicional.
*   `> [!TIP]` (Dica): Atalhos, produtividade, "pulo do gato".
*   `> [!IMPORTANT]` (Importante): Dados cruciais para o entendimento.
*   `> [!WARNING]` (Atenção): Riscos, erros comuns, coisas a evitar.
*   `> [!CAUTION]` (Cuidado): Ações destrutivas ou críticas.

##### 4. Rodapé "Veja Também"
Obrigatório no final de cada arquivo para manter a teia de conhecimento conectada.
```markdown
> 🔗 **Veja também**:
> *   **[Link Relacionado](../path.md)**: Descrição curta.
```

---

#### 📄 Detalhamento dos Templates
Abaixo, detalhamos cada template disponível, sua filosofia de uso e a explicação de seus blocos internos.

##### 1. Folder README ([`00-folder-readme.md`](doc-templates/00-folder-readme.md))
*   **Propósito**: Atuar como o "Index" ou "Capa" de cada diretório. Nenhum diretório deve existir sem um README explicativo.
*   **Visão**: Quem entra na pasta deve entender em 5 segundos: O que tem aqui? Quem cuida disso? O que é importante?
*   **Estrutura Interna**:
    *   `🎯 Visão Geral`: O "Pitch" do diretório. Resumo executivo.
    *   `📑 Conteúdo`: Lista curada dos arquivos mais importantes (não liste tudo, apenas o vital).
    *   `🤝 Convenções Locais`: Regras que só valem ali (ex: "Aqui usamos Snake Case").

##### 2. Entidade de Dados ([`01-entity.md`](doc-templates/01-entity.md))
*   **Propósito**: Documentar um "Objeto de Negócio" (Model) de ponta a ponta (Banco -> Backend -> Frontend).
*   **Visão**: Eliminar a necessidade de abrir o banco de dados para entender uma tabela.
*   **Estrutura Interna**:
    *   `📋 Metadados`: Tabela, Model, se é Multi-tenant, se tem Soft Delete.
    *   `🏗 Estrutura de Dados`: Diagrama ERD (Mermaid) e Dicionário de Dados (Tabela de colunas).
    *   `🔒 Regras & Policies`: Quem pode criar, editar, ver? (Authorization).
    *   `💻 Implementação`: Rotas da API, Observers, e onde estão os arquivos Vue relacionados.

##### 3. Padrão Técnico ([`02-tech-pattern.md`](doc-templates/02-tech-pattern.md))
*   **Propósito**: Registrar decisões de arquitetura e padrões de código (ADRs - Architecture Decision Records).
*   **Visão**: Evitar "re-inventar a roda" e debates circulares. Se decidimos um padrão, ele vira lei.
*   **Estrutura Interna**:
    *   `🎯 Contexto & Problema`: A "dor" que originou o padrão. Por que mudamos?
    *   `💡 Solução Proposta`: O "remédio". Diagramas conceituais e explicação teórica.
    *   `🛠 Implementação`: Como fazer na prática (Snippets de código, estrutura de pastas).
    *   `⚠️ Anti-Patterns`: O que **NÃO** fazer. Vacinas contra erros comuns.

##### 4. Tarefa / Feature ([`03-task-feature.md`](doc-templates/03-task-feature.md))
*   **Propósito**: Especificação técnica de uma demanda antes de escrever código (Tech Spec).
*   **Visão**: "Pensar antes de codar". Reduzir retrabalho alinhando expectativas técnicas e de negócio.
*   **Estrutura Interna**:
    *   `🎯 Objetivos (DoD)`: Definition of Done. Lista de checkboxes clara do que é "Pronto".
    *   `🛠 Plano de Implementação`: Checklist técnico dividido em Backend, Frontend e Validação.
    *   `❓ Dúvidas & Riscos`: Mapeamento prévio de bloqueios (ex: dependência de API externa).

##### 5. Análise / RFC ([`04-analysis-rfc.md`](doc-templates/04-analysis-rfc.md))
*   **Propósito**: Investigação profunda de problemas complexos ou propostas de grandes mudanças (Request for Comments).
*   **Visão**: Debugar com método científico (Hipótese -> Teste -> Conclusão).
*   **Estrutura Interna**:
    *   `🧐 Problema / Cenário`: Descrição rica do cenário (Logs, contexto).
    *   `🧪 Hipóteses`: Tabela de suspeitas e status de validação.
    *   `🔍 Processo`: Diário de bordo da investigação (Logs, Queries, Tentativas).
    *   `💡 Conclusão`: Veredito final e recomendação de correção.

##### 6. Guia do Usuário ([`05-user-guide.md`](doc-templates/05-user-guide.md))
*   **Propósito**: Ensinar o usuário final a realizar uma tarefa no sistema.
*   **Visão**: Empatia total. Linguagem simples, sem "technobabble" (jargão técnico).
*   **Estrutura Interna**:
    *   `👣 Passo a Passo`: Instruções numeradas e sequenciais.
    *   `📸 Screenshots`: Imagens ilustrativas (obrigatório).
    *   `❓ FAQ / Troubleshooting`: "Se der erro, faça isso". Antecipar frustrações.

##### 7. Bug Report ([`06-bug-error.md`](doc-templates/06-bug-error.md))
*   **Propósito**: Padronizar o relato de erros para facilitar a reprodução e correção.
*   **Visão**: Um bug mal relatado é um bug não corrigido. Fatos > Opiniões.
*   **Estrutura Interna**:
    *   `🔄 Passos para Reproduzir`: Receita de bolo para causar o erro.
    *   `📸 Evidências`: Prints, Logs do Backend, Logs do Console (obrigatório).
    *   `🕵️‍♂️ Análise Técnica`: Espaço para o dev documentar a causa raiz (Root Cause Analysis).

##### 8. Regra de Negócio ([`07-business-rule.md`](doc-templates/07-business-rule.md))
*   **Propósito**: Isolar e documentar uma lógica de negócio complexa e reutilizável.
*   **Visão**: Regras de negócio não devem ficar escondidas em `if/else` no código. Devem ser explícitas.
*   **Estrutura Interna**:
    *   `📜 Definição Detalhada`: A regra em português claro.
    *   `🧪 Cenários (Gherkin)`: "Dado que... Quando... Então...". Testes de aceitação legíveis.
    *   `💻 Implementação`: Onde essa regra vive no código (Service/Class) e snippet.

##### 9. Item de Tech Stack ([`08-tech-stack-item.md`](doc-templates/08-tech-stack-item.md))
*   **Propósito**: Justificar e explicar o uso de uma tecnologia específica no projeto.
*   **Visão**: Cada dependência é um compromisso. Precisamos saber por que "casamos" com ela.
*   **Estrutura Interna**:
    *   `🏆 Por que escolhemos?`: Motivação técnica e de negócio.
    *   `🏗 Implementação`: Como configuramos isso aqui? (Não copie a doc oficial, explique a *nossa* config).
    *   `⚠️ Desafios`: Pegadinhas e lições aprendidas (Knowledge Base).

> [!TIP]
> **Acesso Rápido**: Os templates ficam em [`docs/doc-templates/`](doc-templates/). Copie o conteúdo "raw" e seja feliz!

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
  <small>Documentação markdown mantida com 💜</small>
</div>