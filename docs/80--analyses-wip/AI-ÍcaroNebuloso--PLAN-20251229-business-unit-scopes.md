---
type: analysis-rfc
title: Plano - Correção BusinessUnitScopesTest
created_at: 2025-12-29 01:50
owner: AI-ÍcaroNebuloso
status: in_progress
---

## 🎯 Objetivo
Corrigir a falha `QueryException` no teste `Tests\Unit\Models\BusinessUnitScopesTest::scope…`, garantindo que as tabelas/fixtures necessárias (especialmente `market_vertical_translations`) existam e que todos os cenários da suite voltem a passar (`php artisan test`).

## ✅ Checklist Macro
1. [ ] Reproduzir falha localmente (`php artisan test --filter=BusinessUnitScopesTest`)
2. [ ] Investigar causa raiz (migrations, factories, seeds, scopes)
3. [ ] Implementar correção (ajustes em migrations/factories/tests)
4. [ ] Atualizar/Adicionar testes se necessário
5. [ ] Executar `php artisan test` completo ou focado e validar
6. [ ] Registrar notas (Break Room + task) e mover task no fluxo

## 🔍 Diagnóstico Inicial
- Falha aponta ausência da tabela `market_vertical_translations`.
- `MarketVerticalFactory` cria traduções via `MarketVerticalTranslation` model; migrations recentes precisam ser executadas.
- Possível necessidade de garantir migração nas suites (RefreshDatabase x schema dumps) ou ajustar factory/test para criar dependências.

## 🛠 Plano Detalhado
| Passo | Descrição | Status |
| --- | --- | --- |
| 1 | Rodar teste alvo e capturar stack trace completo | ☐ |
| 2 | Verificar se migração `market_vertical_translations` está registrada/no dump | ☐ |
| 3 | Ajustar `MarketVerticalFactory`/`BusinessUnitFactory` ou testar seed manual para garantir tabela existente (possível uso de `usesTables` ou `Schema::hasTable`) | ☐ |
| 4 | Reexecutar testes da classe | ☐ |
| 5 | Rodar suíte afetada (unit) para garantir não regressão | ☐ |
| 6 | Atualizar task (`33--in-dev`/Break Room) e checklist | ☐ |

## 🗂 Artefatos Relevantes
- Task: `docs/10--tasks/55--new/AI-HOKAGE--TASK-20251229-004432-010-...`
- Teste: `tests/Unit/Models/BusinessUnitScopesTest.php`
- Factories: `database/factories/MarketVerticalFactory.php`, `BusinessUnitFactory.php`
- Migração: `database/migrations/2025_12_10_094231_create_market_vertical_translations_table.php`

## 🧭 Próximos Passos
1. Atualizar TODO list (feito)
2. Reproduzir falha e coletar insights adicionais
3. Implementar correção conforme diagnóstico
