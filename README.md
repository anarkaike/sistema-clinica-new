# Sistema de Clinica

Sistema de gestão de clínicas com arquitetura SaaS multi-tenant, desenvolvido com Laravel, Vue e Inertia. Este repositório apresenta o código e as decisões técnicas do projeto para estudo e avaliação profissional.

## Tecnologias

- PHP 8.4+ e Laravel 12
- Vue 3, Inertia 2 e Tailwind CSS 4
- PostgreSQL e Redis
- PHPUnit, Vitest, Playwright e Cypress

As versões e dependências estão definidas em `composer.json`, `composer.lock`, `package.json` e nos lockfiles JavaScript.

## Escopo funcional

O código está organizado em módulos de pacientes, agenda e atendimentos, serviços e pacotes, vendas e transações, usuários e permissões, unidades e clínicas. Também contém integrações opcionais com pagamentos, notificações e serviços de IA.

A existência de um módulo ou teste não representa certificação de funcionamento em produção. O projeto deve ser validado no ambiente de destino antes de uso com dados reais.

## Arquitetura

O backend separa controllers, validação, serviços e acesso a dados. O frontend agrupa funcionalidades por domínio em `resources/js/modules`, com componentes compartilhados e uma camada de dados para interações assíncronas.

O contexto de clínica utiliza `business_id` para o isolamento lógico de dados. Consulte as regras e os testes de autorização antes de alterar consultas ou integrações.

- [Arquitetura backend](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)
- [Organização dos módulos frontend](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)
- [Multi-tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)
- [Documentação](docs/README.md)

## Preparação do desenvolvimento

Requisitos: PHP 8.4 com as extensões exigidas pelo Composer, Composer, Node.js 22.12+, PostgreSQL e Redis configurados. Se já existir um ambiente do projeto, reutilize-o.

```bash
composer install
npm ci
cp .env.example .env
php artisan key:generate
```

Ajuste `.env` para seu banco e Redis. Credenciais de integrações são opcionais e devem permanecer fora do Git. No banco de desenvolvimento escolhido, execute as migrações e inicie os processos:

```bash
php artisan migrate
composer run dev
```

Não execute migrações ou seeders em bancos de terceiros. Use apenas dados fictícios para demonstrações.

## Verificação

Prepare um banco exclusivo de testes usando `.env.testing.example` como referência; nunca aponte testes para o banco de uso real.

```bash
php artisan test --env=testing
npm test
npm run type-check
npm run build
```

Os testes de navegador dependem de configuração e de uma aplicação acessível. Consulte [tests/README.md](tests/README.md) e [tests/playwright/README.md](tests/playwright/README.md).

## Estrutura

```text
app/                 Backend Laravel
config/              Configurações da aplicação
database/            Migrações, factories e seeders
resources/js/        Interface Vue e módulos de domínio
routes/              Rotas web e API
tests/               Testes automatizados
docs/                Documentação técnica e funcional
```

## Segurança e publicação

Não versione arquivos de ambiente privados, bancos, sessões, logs, uploads privados ou capturas de testes. Antes de publicar um repositório existente, examine também seu histórico Git e revogue credenciais que tenham sido versionadas. Consulte [SECURITY.md](SECURITY.md).

O build não altera traduções; a manutenção de idiomas é explícita (`npm run i18n:sync`).

O TypeScript ainda permite código legado sem modo estrito global; `npm run type-check` valida os contratos atuais.

A documentação técnica contém material histórico; confirme as instruções contra o código e as configurações atuais. Este repositório não declara certificação de segurança ou conformidade com a LGPD.


## Docker

A imagem usa PHP 8.4 e Apache, com assets gerados pelo Vite e dependências instaladas pelos lockfiles. Não instala ferramentas de agentes nem inclui bancos locais.

No `.env`, configure `APP_KEY` e `DB_PASSWORD` antes de usar o Compose existente. As portas são expostas somente em loopback por padrão. O Compose usa cache no PostgreSQL e desativa o cache opcional Lada, portanto não depende de um Redis não declarado. O container não gera chaves nem aplica migrações automaticamente. Aplique-as explicitamente no ambiente escolhido; `RUN_MIGRATIONS=1` é uma opção deliberada de inicialização.

## Qualidade e limitações

O workflow [Quality](.github/workflows/quality.yml) verifica TypeScript, testes frontend, testes backend em PostgreSQL isolado e build Docker. Os testes de navegador e o QA visual são etapas separadas.

As integrações externas exigem configuração e credenciais próprias. O repositório não inclui dados reais de pacientes ou uma instalação de produção pronta. A licença do código é [MIT](LICENSE); as dependências mantêm suas próprias licenças.
