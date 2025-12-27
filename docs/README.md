# 📘 Documentação do Sistema de Clínica

![Project Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=flat-square&logo=laravel)
![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vue.js)
![Inertia](https://img.shields.io/badge/Inertia.js-2.0-9553E9?style=flat-square&logo=inertia)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)

---

## 👋 Olá, Dev! Bem-vindo a Bordo.

Você acaba de aterrissar no **Hub Central de Conhecimento** do nosso sistema. Se você está lendo isso, provavelmente é porque precisa entender como as engrenagens giram por aqui, certo?

Este não é apenas um repositório de arquivos de texto; é o **mapa do tesouro** do projeto. Aqui, organizamos tudo o que você precisa saber para navegar, desenvolver e manter o sistema com segurança e eficiência. Desde "como rodar o projeto" até "qual a regra de negócio para agendamentos complexos", tudo está catalogado nas pastas abaixo.

> 💡 **Dica de Ouro**: Se você é novo no projeto, comece pelo **[Manual de Primeiros Passos](30--user-manual/00--getting-started.md)** e depois dê uma olhada nos **[Padrões de Arquitetura](40--tech-manual/20--project-architecture-patterns/README.md)**.

---

## 🛠️ Nosso Arsenal Tecnológico

Para construir um sistema robusto, escalável e moderno, escolhemos a dedo as melhores ferramentas do mercado. Abaixo, você confere quem são os "protagonistas" do nosso show.

### 🧠 Backend (O Cérebro)

O núcleo do sistema roda sobre o poderoso **Laravel 12**, garantindo segurança e produtividade.

| Tecnologia | Papel no Sistema | Pacote Principal |
| :--- | :--- | :--- |
| **Laravel Framework** | A fundação robusta de todo o backend. | `laravel/framework` |
| **Inertia.js** | A "cola" mágica que une o Laravel ao Vue.js sem precisar de uma API complexa. | `inertiajs/inertia-laravel` |
| **Laravel Sanctum** | Gerencia a autenticação leve e segura para SPAs. | `laravel/sanctum` |
| **Laravel Orion** | Criação rápida de APIs RESTful completas. | `tailflow/laravel-orion` |
| **Laravel Lang** | Suporte a múltiplos idiomas (i18n) nos models. | `laravel-lang/models` |
| **MailerSend** | Driver para envio transacional de e-mails. | `mailersend/laravel-driver` |

### 🎨 Frontend (A Face)

A interface é construída como uma **Single Page Application (SPA)** moderna, proporcionando uma experiência fluida.

| Tecnologia | Papel no Sistema | Pacote Principal |
| :--- | :--- | :--- |
| **Vue.js 3** | Framework reativo para construção da interface. | `vue` |
| **Ant Design Vue** | Biblioteca de componentes UI rica e empresarial. | `ant-design-vue` |
| **Tailwind CSS 4** | Estilização utilitária rápida e moderna. | `tailwindcss` |
| **Headless UI** | Componentes acessíveis e sem estilo (usados com Tailwind). | `@headlessui/vue` |
| **TanStack Query** | Gerenciamento de estado assíncrono e cache de dados. | `@tanstack/vue-query` |
| **Pinia** | Store oficial para gerenciamento de estado global. | `pinia` |
| **VeeValidate + Zod** | Validação de formulários robusta e tipada. | `vee-validate`, `zod` |
| **FullCalendar** | Componente avançado para gestão de agendas. | `@fullcalendar/vue3` |
| **Day.js** | Manipulação de datas leve e eficiente. | `dayjs` |
| **Lucide Icons** | Ícones vetoriais modernos e consistentes. | `lucide-vue-next` |

---

## 📏 Padrões e Convenções (O "Jeito da Casa")

Para manter a ordem no caos, seguimos algumas regras sagradas. Respeitá-las é respeitar o seu colega (e o seu "eu" do futuro).

### 📝 Documentação
*   **Formato**: Sempre use **Markdown** (`.md`).
*   **Nomenclatura**:
    *   🗂️ Pastas e Arquivos: `kebab-case` (ex: `user-manual.md`).
    *   🔢 Ordenação: Use prefixos (`00-`, `10-`) para forçar a ordem correta.
*   **Links**: **Sempre** use caminhos relativos. Isso permite que a documentação funcione offline ou direto no GitHub.
*   **Idioma**: 🇧🇷 Português do Brasil é a nossa língua oficial.

### 📋 Templates (Não reinvente a roda)
Temos modelos prontos para quase tudo. Use-os para ganhar tempo e manter o padrão. Fique avontade para criar novos templates.

| Template | Quando Usar? |
| :--- | :--- |
| **[📂 Folder Readme](doc-templates/00-folder-readme.md)** | Ao criar uma nova pasta, para explicar o que tem dentro. |
| **[🧊 Entidade](doc-templates/01-entity.md)** | Para documentar novas tabelas, models ou conceitos de dados. |
| **[🏗️ Padrão Técnico](doc-templates/02-tech-pattern.md)** | Ao definir uma nova arquitetura ou decisão técnica importante. |
| **[✅ Tarefa/Feature](doc-templates/03-task-feature.md)** | Para especificar o que precisa ser desenvolvido (Task). |
| **[🔍 Análise/RFC](doc-templates/04-analysis-rfc.md)** | Para propostas técnicas, investigações ou Request for Comments. |
| **[📖 Guia de Usuário](doc-templates/05-user-guide.md)** | Para criar manuais que o usuário final vai ler. |
| **[🐛 Bug Report](doc-templates/06-bug-error.md)** | Para documentar erros encontrados e como reproduzi-los. |
| **[⚖️ Regra de Negócio](doc-templates/07-business-rule.md)** | Para explicar lógicas complexas (cálculos, permissões, fluxos). |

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

> [!TIP]
> **Dica**: Atalhos, sugestões de produtividade ou "pulo do gato".

> [!IMPORTANT]
> **Importante**: Informação crucial para o entendimento do tópico.

> [!WARNING]
> **Atenção**: Alerta sobre possíveis erros ou comportamentos inesperados.

> [!CAUTION]
> **Perigo**: Ações que podem causar perda de dados ou falhas de segurança.
```

#### 3. Navegação Contextual
Logo após o título ou introdução, forneça links rápidos.

```markdown
> 🔗 **Relacionados**: [Documento A](./doc-a.md) • [Link Externo](https://...)
> 📑 **Índice**: [Tópico 1](#topico-1) • [Tópico 2](#topico-2)
```

#### 4. Árvore de Arquivos (File Tree)
Para explicar estruturas de diretórios, use blocos de código ou listas hierárquicas com ícones.

```markdown
- 📂 **src/modules/**
  - 📂 **users/**
    - 📄 `UsersService.php` - *Lógica de negócio*
    - 📄 `UsersController.php` - *Camada HTTP*
```

#### 5. Código e Referências
Sempre especifique a linguagem e o caminho do arquivo.

```markdown
**`app/Models/User.php`**
```php
class User extends Authenticatable { ... }
``` (fechar crases)
```

---

## 🗺️ Mapa Completo da Documentação

Abaixo você encontra a árvore completa de todo o conhecimento acumulado no projeto. Sinta-se à vontade para explorar!

- **[docs/](README.md)** - *Raiz da documentação*
  - **[00--intro/](00--intro/README.md)** - *Introdução e guias para IA*
    - [README.md](00--intro/README.md) - *Visão geral da pasta*
    - [ai-agents-mcp-instructions.md](00--intro/ai-agents-mcp-instructions.md) - *Instruções de ferramentas MCP*
    - [ai-agents-mcp-recommendations.md](00--intro/ai-agents-mcp-recommendations.md) - *Recomendações de uso de IA*
    - [ai-agents-ui-guide.md](00--intro/ai-agents-ui-guide.md) - *Guia de UI/UX para Agentes*
    - [legacy-index.md](00--intro/legacy-index.md) - *Índice histórico (preservação)*
  - **[10--tasks/](10--tasks/README.md)** - *Gestão de Tarefas (Kanban)*
    - [README.md](10--tasks/README.md) - *Visão geral do Kanban*
    - **[33--in-dev/](10--tasks/33--in-dev/README.md)** - *Tarefas em andamento*
      - [00001---camadas-entidades.md](10--tasks/33--in-dev/00001---camadas-entidades.md) - *Refatoração de camadas*
      - [00002---analise-cobertura-testes-usuarios.md](10--tasks/33--in-dev/00002---analise-cobertura-testes-usuarios.md) - *Análise de testes de usuários*
      - [README.md](10--tasks/33--in-dev/README.md) - *Índice de tarefas em dev*
    - **[55--new/](10--tasks/55--new/README.md)** - *Novas tarefas (Inbox)*
      - [README.md](10--tasks/55--new/README.md) - *Índice de novas tarefas*
    - **[77--done/](10--tasks/77--done/README.md)** - *Tarefas concluídas*
      - [README.md](10--tasks/77--done/README.md) - *Índice de tarefas feitas*
  - **[20--changelog/](20--changelog/README.md)** - *Histórico de Mudanças*
    - [README.md](20--changelog/README.md) - *Índice do changelog*
    - [changelog-guide.md](20--changelog/changelog-guide.md) - *Guia de como registrar mudanças*
    - [changelog.json](20--changelog/changelog.json) - *Registro estruturado de versões*
  - **[30--user-manual/](30--user-manual/README.md)** - *Manual do Usuário*
    - [README.md](30--user-manual/README.md) - *Índice do manual*
    - [00--getting-started.md](30--user-manual/00--getting-started.md) - *Primeiros passos no sistema*
    - **[33--flows/](30--user-manual/33--flows/README.md)** - *Fluxos de Uso*
      - [README.md](30--user-manual/33--flows/README.md) - *Índice de fluxos*
  - **[40--tech-manual/](40--tech-manual/README.md)** - *Manual Técnico (Devs)*
    - [README.md](40--tech-manual/README.md) - *Índice técnico*
    - [00--database-migration.md](40--tech-manual/00--database-migration.md) - *Guia de migrações de banco*
    - [00--lookups.md](40--tech-manual/00--lookups.md) - *Uso de tabelas de lookup*
    - [00--nomenclatura.md](40--tech-manual/00--nomenclatura.md) - *Padrões de nomes*
    - [i18n.md](40--tech-manual/i18n.md) - *Internacionalização (i18n)*
    - **[20--project-architecture-patterns/](40--tech-manual/20--project-architecture-patterns/README.md)** - *Padrões de Arquitetura*
      - [README.md](40--tech-manual/20--project-architecture-patterns/README.md) - *Índice de arquitetura*
      - **[backend-patterns/](40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md) - *Padrões de Backend*
        - [ai-services.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/ai-services.md) - *Integração com IA*
        - [authorization.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md) - *Controle de acesso e permissões*
        - [backend-libraries.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/backend-libraries.md) - *Bibliotecas principais do PHP*
        - [controllers.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md) - *Estrutura de Controllers*
        - [error-handling.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md) - *Tratamento de erros*
        - [models.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md) - *Padrões de Eloquent Models*
        - [multi-tenancy.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md) - *Arquitetura Multi-tenant*
        - [observers.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md) - *Uso de Observers*
        - [repositories.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md) - *Pattern Repository*
        - [resources.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/resources.md) - *API Resources*
        - [services.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md) - *Camada de Serviço*
        - [sync-endpoints.md](40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md) - *Sincronização offline-first*
      - **[business-patterns/](40--tech-manual/20--project-architecture-patterns/business-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/business-patterns/README.md) - *Padrões de Negócio*
      - **[database-patterns/](40--tech-manual/20--project-architecture-patterns/database-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/database-patterns/README.md) - *Padrões de Banco de Dados*
        - [factories-seeders.md](40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md) - *Geração de dados falsos*
        - [memberships.md](40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md) - *Gestão de membros*
        - [migrations.md](40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md) - *Versionamento de banco*
      - **[design-patterns/](40--tech-manual/20--project-architecture-patterns/design-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/design-patterns/README.md) - *Design Patterns gerais*
      - **[frontend-patterns/](40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md) - *Padrões de Frontend*
        - [catalog-pattern.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md) - *Catálogo de componentes*
        - [componentes-reutilizaveis.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md) - *Componentes Vue globais*
        - [estrutura-modulos.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md) - *Organização modular Vue*
        - [frontend-libraries.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md) - *Libs JS/Vue*
        - [http-client.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md) - *Cliente HTTP (Axios)*
        - [tanstack-query.md](40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md) - *Gerenciamento de estado server-state*
      - **[tests-patterns/](40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**
        - [README.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md) - *Padrões de Testes*
        - [backend-test-patterns.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md) - *Testes de Backend (Pest/PHPUnit)*
        - [frontend-test-patterns.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md) - *Testes de Componente (Vitest)*
        - [playwright-examples.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright-examples.md) - *Exemplos E2E*
        - [playwright-selectors.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright-selectors.md) - *Seletores de teste*
        - [playwright.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md) - *Configuração E2E*
        - [services-coverage-plan.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/services-coverage-plan.md) - *Plano de cobertura*
        - [services-coverage-summary.md](40--tech-manual/20--project-architecture-patterns/tests-patterns/services-coverage-summary.md) - *Resumo de cobertura*
    - **[40--entities/](40--tech-manual/40--entities/README.md)** - *Entidades*
      - [README.md](40--tech-manual/40--entities/README.md) - *Índice de entidades*
      - [00--getting-started.md](40--tech-manual/40--entities/00--getting-started.md) - *Introdução a entidades*
      - [22--entity-page-list.md](40--tech-manual/40--entities/22--entity-page-list.md) - *Padrão de listagem*
      - **[entities/](40--tech-manual/40--entities/entities/)**
        - [services.entity.md](40--tech-manual/40--entities/entities/services.entity.md) - *Entidade Serviços*
        - [users.entity.md](40--tech-manual/40--entities/entities/users.entity.md) - *Entidade Usuários*
    - **[50--devops/](40--tech-manual/50--devops/README.md)** - *Infraestrutura*
      - [README.md](40--tech-manual/50--devops/README.md) - *Índice DevOps*
      - [render-blueprint.md](40--tech-manual/50--devops/render-blueprint.md) - *Deploy no Render*
    - **[60--known-errors/](40--tech-manual/60--known-errors/README.md)** - *Erros Conhecidos*
      - [README.md](40--tech-manual/60--known-errors/README.md) - *Índice de erros*
    - **[80--backlog/](40--tech-manual/80--backlog/README.md)** - *Backlog Técnico*
      - [README.md](40--tech-manual/80--backlog/README.md) - *Índice backlog*
  - **[70--external/](70--external/README.md)** - *Documentação Externa*
    - [README.md](70--external/README.md) - *Índice externo*
    - [EvolutionAPI.postman_collection.json](70--external/EvolutionAPI.postman_collection.json) - *Collection Postman EvolutionAPI*
  - **[80--analyses-wip/](80--analyses-wip/README.md)** - *Análises em Progresso (WIP)*
    - [README.md](80--analyses-wip/README.md) - *Índice WIP*
    - [MELHORIAS-README.md](80--analyses-wip/MELHORIAS-README.md) - *Rascunho de melhorias*
    - [O_QUE_FALTA.md](80--analyses-wip/O_QUE_FALTA.md) - *Lista de pendências*
    - [PLANO-ACAO-MELHORIAS.md](80--analyses-wip/PLANO-ACAO-MELHORIAS.md) - *Plano de ação*
    - [PLANO-ACAO-RESUMO.md](80--analyses-wip/PLANO-ACAO-RESUMO.md) - *Resumo executivo*
    - [RELATORIO-ENTIDADES-INCOMPLETAS.md](80--analyses-wip/RELATORIO-ENTIDADES-INCOMPLETAS.md) - *Auditoria de entidades*
    - [RELATORIO-PADROES-E-LACUNAS.md](80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md) - *Auditoria de padrões*
    - [TESTES-FALTANTES-SERVICE-PACKAGES.md](80--analyses-wip/TESTES-FALTANTES-SERVICE-PACKAGES.md) - *Lacunas de testes*
    - [analise-cobertura-business-businessunit.md](80--analyses-wip/analise-cobertura-business-businessunit.md) - *Cobertura BusinessUnit*
    - [analise-cobertura-testes-lookup.md](80--analyses-wip/analise-cobertura-testes-lookup.md) - *Cobertura Lookups*
    - [analise-testes-api-keys.md](80--analyses-wip/analise-testes-api-keys.md) - *Análise API Keys*
    - [analise-testes-service-categories.md](80--analyses-wip/analise-testes-service-categories.md) - *Análise Service Categories*
    - [relatorio-cobertura-service-categories.md](80--analyses-wip/relatorio-cobertura-service-categories.md) - *Relatório de cobertura*
  - **[90--legacies/](90--legacies/README.md)** - *Legado*
    - [README.md](90--legacies/README.md) - *Índice legado*
    - **[history/](90--legacies/history/)**
      - [DATABASE_ERD.md](90--legacies/history/DATABASE_ERD.md) - *ERD antigo*
      - [MULTI_TENANT_SECURITY.md](90--legacies/history/MULTI_TENANT_SECURITY.md) - *Segurança legada*
      - [SEEDERS.md](90--legacies/history/SEEDERS.md) - *Seeders antigos*
      - [TABELAS_MULTI_TENANT.md](90--legacies/history/TABELAS_MULTI_TENANT.md) - *Tabelas legadas*
    - **[legacy-system-react/](90--legacies/legacy-system-react/)**
      - [0000_baseline_schema.sql](90--legacies/legacy-system-react/0000_baseline_schema.sql) - *Schema base*
      - [0001_baseline_rls.sql](90--legacies/legacy-system-react/0001_baseline_rls.sql) - *RLS base*
      - [0002_baseline_seeds.sql](90--legacies/legacy-system-react/0002_baseline_seeds.sql) - *Seeds base*
      - [0003_database_objects.sql](90--legacies/legacy-system-react/0003_database_objects.sql) - *Objetos DB*
      - [0004_expand_demo_schedules.sql](90--legacies/legacy-system-react/0004_expand_demo_schedules.sql) - *Dados demo*
      - [schema.ts](90--legacies/legacy-system-react/schema.ts) - *Tipagem TS antiga*
  - **[99--tmps/](99--tmps/README.md)** - *Temporários*
    - [README.md](99--tmps/README.md) - *Índice temporário*
    - [theme.json](99--tmps/theme.json) - *Tema temporário*
  - **[doc-templates/](doc-templates/README.md)** - *Templates*
    - [README.md](doc-templates/README.md) - *Índice de templates*
    - [00-folder-readme.md](doc-templates/00-folder-readme.md) - *Template de Pasta*
    - [01-entity.md](doc-templates/01-entity.md) - *Template de Entidade*
    - [02-tech-pattern.md](doc-templates/02-tech-pattern.md) - *Template de Padrão Técnico*
    - [03-task-feature.md](doc-templates/03-task-feature.md) - *Template de Tarefa/Feature*
    - [04-analysis-rfc.md](doc-templates/04-analysis-rfc.md) - *Template de Análise/RFC*
    - [05-user-guide.md](doc-templates/05-user-guide.md) - *Template de Guia de Usuário*
    - [06-bug-error.md](doc-templates/06-bug-error.md) - *Template de Bug Report*
    - [07-business-rule.md](doc-templates/07-business-rule.md) - *Template de Regra de Negócio*
