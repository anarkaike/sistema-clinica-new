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

## 📊 Radar em Tempo Real

> Fonte oficial (SSoT local): execute `npx ai-doc status` ou abra `.ai-workspace/memory/project-state.json`.

| Item | Valor |
| :--- | :--- |
| **Fase Atual** | Wave 1 — **AI-GAARA** |
| **Sprint** | #5 · 04/01/2026 → 18/01/2026 |
| **Objetivo** | Executar a Onda 1 e normalizar o kernel após a auditoria |
| **Task ativa** | `wave-1-ai-gaara` |

> ⚙️ **Ritual Automático**: rode `npm run ai:auto-ritual` para processar fila, dashboard, lint e presença em sequência única. A rotina gera evidências em `.ai-workspace/memory/memory-log.md` e está descrita em [`docs/40--tech-manual/41--ia/README.md`](40--tech-manual/41--ia/README.md).

### 🚀 Sou novo aqui!
Se você acabou de chegar, comece entendendo a **visão geral do Kernel** (`node_modules/ai-agent-ide-context-sync/README.md`) e, em seguida, leia o **[Manual do Usuário](30--user-manual/README.md)** com o **[guia de primeiros passos](30--user-manual/00--getting-started.md)** para ver o sistema rodando.

### 🤖 Manual do Operador (IA + Humano)
Nossa metodologia de trabalho é única e altamente automatizada. Consulte o Kernel do Agente (`node_modules/ai-agent-ide-context-sync/README.md`) para entender como colaborar com nossas IAs, usar os scripts de automação (Linter, Dashboard) e seguir a filosofia "Docs First".

### 🏗️ Quero entender a Arquitetura
Para os engenheiros de software de plantão, preparamos um **[manual técnico completo](40--tech-manual/README.md)**. Nele, dissecamos nossa **[arquitetura e padrões](40--tech-manual/20--project-architecture-patterns/README.md)**, explicamos como funciona o **[Backend Service Layer](40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)** e o **[Frontend Modular Monolith](40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**, e detalhamos nossa estratégia de **[Multi-Tenancy](40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**.

### 📅 O que tem pra fazer?
Quer colocar a mão na massa? O quadro oficial fica no **SSoT local** (`.ai-workspace/tasks/`).  
Se não tiver acesso direto ao diretório privado, rode:
```bash
npm run ai:tasks:view -- --status in-dev
npm run ai:tasks:view -- --status backlog
```
> Alternativa: workflow `/go-task` abre o painel interativo.

Ao concluir uma entrega, execute o checklist com:
```bash
npm run ai:tasks:checklist -- --path .ai-workspace/tasks/README.md
```
Isso garante atualização no ClickUp/Changelog sem precisar abrir o arquivo privado manualmente.

### 👥 Como o usuário usa isso?
Às vezes a gente esquece, mas tem gente de verdade usando o sistema! O **[Manual do Usuário](30--user-manual/README.md)** explica as funcionalidades do ponto de vista de quem opera a clínica, cobrindo desde **[fluxos principais](30--user-manual/33--flows/README.md)** até detalhes de cada tela.

> 🔗 **Veja também**:
> *   **[Manual Técnico](40--tech-manual/README.md)**: Detalhes de implementação.
> *   **[Stack Tecnológica](55--tech-stack/README.md)**: Ferramentas utilizadas.
> *   **[DevOps](40--tech-manual/50--devops/README.md)**: Deploy e infraestrutura.

---

## ✅ Checklist rápido de sincronização (Docs ↔ Kernel)
1. `npx ai-doc status` — garante módulos carregados e paths válidos.
2. `npm run ai:list-ids` → confirme persona/identidade indicada no greeting.
3. `npx ai-doc build` → atualiza regras dos IDEs (`.windsurfrules`, `.cursorrules`, `.trae/...`).
4. Rodar `npm run ai:lint` (ou `scripts/lint-docs.js`) após editar Markdown para manter o status verde no SSoT `.ai-workspace/analysis/lint-report.md` e, quando necessário, publicar o espelho em `docs/99--metrics/lint-report.md`.
5. `npm run ai:auto-ritual` antes de grandes entregas para sincronizar queue, dashboards e presença conforme playbook da pasta `40--tech-manual/41--ia`.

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

#### 📄 Detalhamento dos Templates
Abaixo, detalhamos os templates realmente disponíveis no repositório (`../node_modules/ai-agent-ide-context-sync/modules/templates/assets/`). Sempre acesse-os pelo repositório local; a cópia em `/docs` é apenas referência.

##### 1. Folder README ([`tmp--global--doc-folder-readme.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-folder-readme.md))
*   **Propósito**: Ser o índice de cada pasta.
*   **Estrutura**: `Visão Geral`, `Conteúdo`, `Convenções Locais`.

##### 2. Entidade de Dados ([`tmp--global--doc-entity.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-entity.md))
*   **Propósito**: Documentar modelos (tabela, backend, frontend).
*   **Blocos**: Metadados, Estrutura de Dados, Regras, Implementação.

##### 3. Padrão Técnico / ADR ([`tmp--global--doc-tech-pattern.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-pattern.md))
*   **Propósito**: Registrar decisões arquiteturais.
*   **Blocos**: Contexto, Solução, Implementação, Anti-patterns.

##### 4. Tarefa / Feature ([`___tasks/template.md`](../node_modules/ai-agent-ide-context-sync/modules/tasks/instruction.md))
*   **Propósito**: Criar tasks operacionais (utilize o template oficial do módulo `___tasks`).
*   **Blocos**: Contexto, Mapa de Contexto, Passo a Passo, DoD.

##### 5. Análise / RFC ([`tmp--global--doc-analysis-rfc.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-analysis-rfc.md))
*   **Propósito**: Guiar investigações e propostas complexas.
*   **Blocos**: Problema, Hipóteses, Processo, Conclusão.

##### 6. Guia do Usuário ([`tmp--global--doc-user-guide.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-user-guide.md))
*   **Propósito**: Ensinar fluxos ao usuário final.
*   **Blocos**: Passo a Passo, Screenshots, FAQ/Troubleshooting.

##### 7. Regra de Negócio ([`tmp--global--doc-business-rule.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-business-rule.md))
*   **Propósito**: Materializar regras reutilizáveis.
*   **Blocos**: Definição, Cenários (Gherkin), Implementação.

##### 8. Item de Tech Stack ([`tmp--global--doc-tech-stack.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-stack.md))
*   **Propósito**: Justificar tecnologias adotadas.
*   **Blocos**: Por que escolhemos, Como configuramos, Desafios.

##### 9. Test Case / Bug Report ([`tmp--global--doc-test-case.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-test-case.md))
*   **Propósito**: Padronizar relatos de bugs e casos de teste.
*   **Blocos**: Cenário, Passos para reproduzir, Evidências, Resultado esperado.

> [!TIP]
> Há outros templates auxiliares (context-root, context-sub, meta-epic, space, etc.). Consulte o `README.md` dessa pasta para escolher o melhor formato antes de iniciar uma documentação nova.

### 🛠️ Gerar Documentação via Builder

Use o script `npx ai-doc build` para reconstruir `/docs` a partir do modelo em `.ai-workspace`.

1. **Modo padrão (`--mode=test`)** → escreve em `/docs-new` e mantém `/docs` intacto. O script valida se `doc_test` está configurado no `config.json` e aborta com instruções caso o campo esteja ausente.
2. **Modo produção (`--mode=prod`)** → sobrescreve `/docs`. Utilize apenas com autorização explícita.
3. Após copiar a estrutura, o builder faz pós-processamento automático:
   - Garante frontmatter mínimo (`title`, `status`, `last_updated`) em todos os `.md`.
   - Remove arquivos vazios não Markdown ou adiciona nota `TODO` em placeholders e imprime um resumo com a contagem de arquivos ajustados/removidos.

> ✅ **Checklist rápido após rodar o builder**
> - Verifique o conteúdo da pasta alvo (`ls -R docs-new | head -n 20`);
> - Confirme que `node_modules/ai-agent-ide-context-sync/modules/templates/assets` foi sincronizada;
> - Revise placeholders marcados para preenchimento antes de promover o build para `/docs`.

---

## 📂 Detalhamento por Diretório

Explorando a documentação pasta por pasta para você não perder nenhum detalhe.

/README.md)**. Inclui guias como **[Criar Nova Entidade](40--tech-manual/40--entities/11--new-entity-guide.md)** e a **[Lista de Páginas](40--tech-manual/40--entities/22--entity-page-list.md)**. A pasta **[Entities Detail](40--tech-manual/40--entities/entities/)** detalha cada Model (Ex: **[Patient](40--tech-manual/40--entities/entities/patient.entity.md)**, **[Appointment](40--tech-manual/40--entities/entities/appointment.entity.md)**, **[Business](40--tech-manual/40--entities/entities/business.entity.md)**).
*   **DevOps**: Infraestrutura e deploy são cobertos em **[DevOps](40--tech-manual/50--devops/README.md)**, incluindo o **[Blueprint do Render](40--tech-manual/50--devops/render-blueprint.md)**.
*   **Suporte**: **[Erros Conhecidos](40--tech-manual/60--known-errors/README.md)** e **[Débitos Técnicos](40--tech-manual/80--backlog/README.md)**.

> 🔗 **Veja também**:
> *   **[Lookups e Enums](40--tech-manual/00--lookups.md)**: Tabelas auxiliares.
> *   **[Sync Endpoints](40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**: Estratégia Offline-First.

tech-manual/40--entities/entities/transaction.entity.md): Transações Financeiras.
                - [`user_professional.entity.md`](40--tech-manual/40--entities/entities/user_professional.entity.md): Profissionais de Saúde.
                - [`users.entity.md`](40--tech-manual/40--entities/entities/users.entity.md): Usuários do Sistema.
                - [`work_schedule.entity.md`](40--tech-manual/40--entities/entities/work_schedule.entity.md): Escalas de Trabalho.
        - **[`50--devops/`](40--tech-manual/50--devops/)** _(Infraestrutura)_
            - [`README.md`](40--tech-manual/50--devops/README.md): Visão geral de DevOps.
            - [`render-blueprint.md`](40--tech-manual/50--devops/render-blueprint.md): Configuração de Deploy no Render.
        - **[`41--ia/`](40--tech-manual/41--ia/)** _(Inteligência Artificial & Automação)_
        - [`README.md`](40--tech-manual/41--ia/README.md): Guia dos pipelines de IA, rituais automáticos (`npm run ai:auto-ritual`) e telemetria obrigatória.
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
        - [`AI-COMETA--PLAN-20251229-work-in-new-tasks.md`](80--analyses-wip/AI-COMETA--PLAN-20251229-work-in-new-tasks.md): plano de referência atualizado.
        - > ℹ️ Demais relatórios mencionados em versões antigas foram concluídos ou arquivados junto das tasks correspondentes.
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
    - **[`node_modules/ai-agent-ide-context-sync/modules/templates/assets/`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/)** _(Templates)_
        - [`README.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/README.md): Guia de uso dos templates.
        - [`tmp--global--doc-folder-readme.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-folder-readme.md): Template para README de diretório.
        - [`tmp--global--doc-entity.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-entity.md): Template para documentação de Entidade.
        - [`tmp--global--doc-tech-pattern.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-pattern.md): Template para Padrão Técnico.
        - [`tmp--global--doc-analysis-rfc.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-analysis-rfc.md): Template para RFC ou Análise Técnica.
        - [`tmp--global--doc-user-guide.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-user-guide.md): Template para Guia do Usuário.
        - [`tmp--global--doc-business-rule.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-business-rule.md): Template para Regra de Negócio.
        - [`tmp--global--doc-tech-stack.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-stack.md): Template para Item de Stack Tecnológica.
---

<div align="center">
  <small>Documentação markdown mantida com 💜</small>
</div>
