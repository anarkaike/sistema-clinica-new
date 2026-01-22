# Entity Scaffold – Uso rápido

> Comando: `php artisan entity:scaffold {slug} {--force} {--dry-run}`

## Blueprint
- Arquivo: `.ai-workspace/blueprints/entities/{slug}.json`
- Veja o schema em `.ai-workspace/blueprints/README.md`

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

---

## Utilitários de inspeção & manutenção

| Comando | Descrição | Exemplos |
| --- | --- | --- |
| `php artisan entity:describe {slug} [--json]` | Resumo rápido com camadas, campos, relações e sugestões. | `php artisan entity:describe services` |
| `php artisan entity:diff {slug} [--json]` | Mostra apenas divergências (arquivos ausentes, campos/relations faltando). Ideal antes de refatorar. | `php artisan entity:diff users` |
| `php artisan entity:lint {slug \| --all} [--ci] [--json]` | Valida pendências usando o relatório. Retorna `exit 1` com `--ci` se existir algo ausente/issue. | `php artisan entity:lint --all --ci` |
| `php artisan entity:report {slug \| --all} [--issues] [--output=path.html]` | Exporta o diagnóstico em HTML (usa `entity:status --html`). | `php artisan entity:report services --output=storage/app/services.html` |
| `php artisan entity:open {slug} [--layer=controller]` | Exibe todos os paths gerados ou apenas o arquivo de uma camada específica. | `php artisan entity:open service_packages --layer=feature` |
| `php artisan entity:playbook {slug} [--md]` | Guia acionável com pendências agrupadas (arquivos/campos/relations) e sugestões. | `php artisan entity:playbook services --md` |
| `php artisan entity:stub-tests {slug} [--frontend] [--backend] [--force]` | Cria testes mínimos (Vitest/Feature) apenas para o que estiver faltando (`--force` recria). | `php artisan entity:stub-tests service_packages --frontend` |
| `php artisan entity:fill-missing {slug?} [--force]` | Gera blueprint mínimo + stubs implementados para arquivos ausentes (pode apontar para uma entidade específica). | `php artisan entity:fill-missing utilities` |

> **Dica:** todos esses comandos reutilizam o mesmo relatório interno do `entity:status`. Se o status estiver desatualizado, rode-o primeiro com `--json` ou `--html` para conferir.

### `entity:status` — novas flags úteis

- `--issues`: compacta a saída para mostrar apenas ausentes/issue.
- `--table=nome_tabela`: foca em uma tabela específica quando a migration cria várias.
- `--all --json`: varredura completa pronta para CI.
- `--html`: gera a saída colorida em HTML (usado pelo `entity:report`).
- `--ci`: devolve `exit 1` automaticamente se houver pendências (compatível com `--json` ou `--html`).
