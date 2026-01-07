# Entity Scaffold – Uso rápido

> Comando: `php artisan entity:scaffold {slug} {--force} {--dry-run}`

## Blueprint
- Arquivo: `.ai-doc/data/blueprints/entities/{slug}.json`
- Veja o schema em `.ai-doc/data/blueprints/README.md`

## O que é gerado
- Backend: migration, model, request, policy, controller, resource/collection, factory, seeder, observer, provider, rotas (routes/generated), teste de feature.
- Frontend: keys, api, queries, lookups, catalog store/selectors, domain (model/validation), utils/filter, UI básica, testes placeholders.

## Flags
- `--dry-run`: lista ações sem escrever arquivos.
- `--force`: sobrescreve sem prompt (caso contrário pergunta).

## Passo a passo sugerido
1) Ajuste o blueprint JSON (campos, sync, frontend).
2) Rode `php artisan entity:scaffold {slug} --dry-run`.
3) Rode sem `--dry-run` para gerar arquivos.
4) Revise UI/tests placeholders e regras de normalização/validação específicas.
5) Rode testes e lint: `npm run test` / `php artisan test`.

## Anotações
- Providers/rotas geradas ficam em `app/Providers/{Entity}ServiceProvider.php` e `routes/generated/{slug}.php` (importe se necessário).
- Normalização do `data/api` usa os campos do blueprint; ajuste manual se houver campos computados.
