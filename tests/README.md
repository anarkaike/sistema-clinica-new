# Testes

## Backend

Use PHP 8.4, as dependências de desenvolvimento do Composer e um banco PostgreSQL exclusivo de testes. Copie `.env.testing.example` para `.env.testing`, configure o acesso ao banco e gere a chave:

```bash
php artisan key:generate --env=testing
php artisan migrate --env=testing --no-interaction
php artisan test --env=testing
```

A suíte contém testes que exigem PostgreSQL tanto em `Unit` quanto em `Feature`. O trait `RefreshesPostgresDatabase` usa transações e pressupõe migrações já aplicadas. Outros testes usam `RefreshDatabase`; o banco de teste é descartável. Nunca use o banco de desenvolvimento ou produção.

```bash
php artisan test --env=testing --filter=ChangelogServiceTest
php artisan test --env=testing --testsuite=Unit
```

Os observers são parcialmente desabilitados em ambiente de teste pelo `AppServiceProvider`. Isso limita a cobertura das consequências assíncronas e dos efeitos desses observers; não equivale a validar os fluxos completos em produção.

## Frontend

```bash
npm ci
npm test
npm run test:coverage
npm run type-check
npm run build
```

A configuração única do Vitest é `vitest.config.ts`, com Happy DOM e cobertura V8. Playwright e Cypress não são coletados pelo Vitest.

## Navegador

Os testes em `tests/playwright` e `cypress` precisam de uma aplicação acessível e dados fictícios preparados. Não são executados pela suíte unitária nem autorizam usar contas ou bancos reais.

## Integração contínua

O workflow de qualidade executa verificações frontend, testes backend com PostgreSQL isolado e build da imagem Docker. Falhas não são convertidas em sucesso nem ignoradas.
