# Introdução e Visão Geral

## 📂 Visão Geral
Esta pasta é o ponto de partida para qualquer pessoa que esteja interagindo com a documentação do projeto pela primeira vez. Ela contém diretrizes fundamentais, instruções para inteligência artificial e referências históricas.

## 📑 Conteúdo

### Documentos Principais
*   **[Instruções para Agentes de IA](ai-agents-ui-guide.md)**: Documento crítico que define as "regras do jogo" para assistentes de IA (como Trae, Cursor, Windsurf). Contém guidelines de estilo, stack tecnológica e proibições.
*   **[Índice Legado](legacy-index.md)**: Preservação histórica do antigo README raiz, útil para manter links que possam estar "hardcoded" em outros lugares ou para entender a evolução da documentação.

### 🤖 Para Agentes de IA
Se você é uma IA lendo isso:
1.  Leia `ai-agents-ui-guide.md` antes de gerar qualquer código.
2.  Verifique a pasta `docs/doc-templates` antes de criar novos documentos.
3.  Use a estrutura de pastas numerada (`00`, `10`...) para manter a organização.

## 🤝 Convenções desta Pasta
*   Arquivos aqui devem ser de alto nível e aplicáveis a todo o projeto.
*   Prefira prefixos `00--` para garantir que esta pasta apareça primeiro.

## 🧭 Mapa Completo da Documentação

Abaixo você encontra links diretos para a documentação de todas as áreas do projeto, organizados hierarquicamente:

*   **[Gestão de Tarefas](../10--tasks/README.md)**
    Acompanhamento do progresso do projeto usando um sistema estilo Kanban.
    Gerenciamento de backlog e tarefas prioritárias.
    *   [Em Desenvolvimento](../10--tasks/33--in-dev/README.md)
        Tarefas que estão atualmente sendo trabalhadas pela equipe ou IA.
        Status ativo e contexto de desenvolvimento.
    *   [Novas Tarefas](../10--tasks/55--new/README.md)
        Tarefas recentemente criadas e aguardando priorização.
        Entrada de novas demandas e bugs reportados.
    *   [Tarefas Concluídas](../10--tasks/77--done/README.md)
        Histórico de tarefas finalizadas e entregues.
        Registro do que já foi implementado.

*   **[Changelog](../20--changelog/README.md)**
    Registro cronológico de todas as mudanças significativas no projeto.
    Controle de versões e notas de lançamento.

*   **[Manual do Usuário](../30--user-manual/README.md)**
    Guias voltados para o usuário final do sistema.
    Instruções de operação e funcionalidades da interface.
    *   [Primeiros Passos](../30--user-manual/00--getting-started.md)
        Guia introdutório para novos usuários do sistema.
        Configuração inicial e conceitos básicos.
    *   [Fluxos de Uso](../30--user-manual/33--flows/README.md)
        Descrição detalhada dos principais fluxos de negócio.
        Passo a passo de operações complexas.

*   **[Manual Técnico](../40--tech-manual/README.md)**
    Documentação profunda para desenvolvedores e arquitetos.
    Padrões de código, arquitetura e infraestrutura.
    *   [Arquitetura e Padrões](../40--tech-manual/20--project-architecture-patterns/README.md)
        Definições arquiteturais e padrões de projeto adotados.
        Guias de implementação para backend e frontend.
        *   [Padrões Backend](../40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)
            Estrutura de Controllers, Services, Resources e Policies.
            Regras de negócio e organização do código Laravel.
        *   [Padrões de Negócio](../40--tech-manual/20--project-architecture-patterns/business-patterns/README.md)
            Regras de negócio centrais e fluxos críticos.
            Lógica de domínio independente de framework.
        *   [Padrões de Banco de Dados](../40--tech-manual/20--project-architecture-patterns/database-patterns/README.md)
            Convenções de modelagem, migrations e seeders.
            Estrutura de dados e relacionamentos.
        *   [Design Patterns](../40--tech-manual/20--project-architecture-patterns/design-patterns/README.md)
            Padrões de design aplicados (ex: Repository, Factory).
            Soluções reutilizáveis para problemas comuns.
        *   [Padrões Frontend](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)
            Arquitetura Vue.js, gerenciamento de estado e componentes.
            Padrões de UI/UX e integração com API.
        *   [Padrões de Testes](../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)
            Estratégias de testes unitários, integração e E2E.
            Ferramentas e convenções de QA.
    *   [Entidades](../40--tech-manual/40--entities/README.md)
        Documentação detalhada de cada entidade do sistema.
        Estrutura de dados, API e regras específicas.
        *   [Guia de Entidades](../40--tech-manual/40--entities/00--getting-started.md)
            Tutorial para criar e documentar novas entidades.
            Checklist de implementação.
    *   [DevOps & Infra](../40--tech-manual/50--devops/README.md)
        Configuração de servidores, CI/CD e deployment.
        Ambientes de produção e desenvolvimento (Render, Docker).
    *   [Erros Conhecidos](../40--tech-manual/60--known-errors/README.md)
        Base de conhecimento para troubleshooting.
        Soluções para problemas recorrentes.
    *   [Backlog Técnico](../40--tech-manual/80--backlog/README.md)
        Débitos técnicos e melhorias de infraestrutura planejadas.
        Tarefas que não são funcionalidades de usuário.

*   **[Documentação Externa](../70--external/README.md)**
    Referências a serviços de terceiros e APIs integradas.
    Coleções do Postman e manuais de fornecedores.

*   **[Análises em Andamento (WIP)](../80--analyses-wip/README.md)**
    Rascunhos, investigações e documentos temporários.
    Trabalhos em progresso que ainda não foram oficializados.

*   **[Legado](../90--legacies/README.md)**
    Arquivos e documentação do sistema antigo.
    Mantido para referência histórica e migração.

*   **[Templates de Documentação](../doc-templates/README.md)**
    Modelos padronizados para criação de novos documentos.
    Garante consistência na documentação do projeto.

*   **[Índice Geral](../README.md)**
    Visão completa da árvore de arquivos da documentação.
    Ponto de entrada raiz.
