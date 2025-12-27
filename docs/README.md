# Documentação do Sistema de Clínica

Esta pasta contém toda a documentação do projeto, organizada para facilitar a navegação e o desenvolvimento.

## Estrutura de Pastas

A documentação segue uma numeração lógica para ordenação (`00`, `10`, `20`...) e gaps (`33`, `55`) para permitir inserções futuras sem renomear tudo.

```text
docs/
├── 00--intro/                 # Introdução, guias para IA e índices históricos
│   ├── AGENTS_IA.md           # Instruções para IA
│   └── 00--README-OLD-INDEX.md # Índice legado
│
├── doc-templates/             # Templates para padronização de documentos (Start Here!)
│   ├── 01-entity.md
│   ├── 02-tech-pattern.md
│   └── ...
│
├── 10--tasks/                 # Gestão de tarefas (Kanban via pastas)
│   ├── 33--in-dev/            # Tarefas em desenvolvimento
│   ├── 55--new/               # Novas tarefas
│   └── 77--done/              # Tarefas concluídas
│
├── 20--changelog/             # Histórico de mudanças e logs de versão
│
├── 30--user-manual/           # Documentação voltada ao usuário final
│   ├── 00--getting-started/   # Primeiros passos
│   └── 33--flows/             # Fluxos de uso
│
├── 40--tech-manual/           # Documentação técnica para desenvolvedores
│   ├── 00--database-migration.md
│   ├── 00--lookups.md
│   ├── 00--nomenclatura.md
│   ├── i18n.md
│   ├── 20--project-architecture-patterns/ # Padrões de arquitetura (Backend/Frontend)
│   ├── 40--entities/          # Documentação específica por entidade
│   ├── 50--devops/            # Infraestrutura, Deploy (Render, Docker)
│   ├── 60--known-errors/      # Base de conhecimento de erros comuns
│   └── 80--backlog/           # Backlog técnico
│
├── 70--external/              # Documentação externa (Postman, referências de terceiros)
│
├── 80--analyses-wip/          # Análises em andamento, rascunhos e investigações
│
├── 90--legacies/              # Documentação e backups do sistema legado
│
├── 99--tmps/                  # Arquivos temporários (a ser ignorado/limpo periodicamente)
│
└── README.md                  # Este arquivo
```

## Convenções

*   **Prefixos Numéricos**: Usados para forçar a ordenação visual no IDE.
*   **Redundância em Nomes**: Arquivos podem ter nomes "redundantes" (ex: `backend-patterns/controllers.backend.md`) para facilitar a busca rápida (Ctrl+P / Cmd+P) e identificação em abas abertas.
*   **README em Pastas**: Cada diretório deve conter um `README.md` explicando seu propósito e conteúdo.
