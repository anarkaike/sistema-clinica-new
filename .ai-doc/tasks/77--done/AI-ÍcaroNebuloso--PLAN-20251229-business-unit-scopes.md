---
type: analysis-rfc
title: Plano - Correção BusinessUnitScopesTest
created_at: 2025-12-29 01:50
owner: AI-ÍcaroNebuloso
status: in_progress
---

## 🎯 Objetivo
Corrigir a falha `QueryException` no teste `Tests\Unit\Models\BusinessUnitScopesTest::scope…`, garantindo que as tabelas/fixtures necessárias (especialmente `market_vertical_translations`) existam e que todos os cenários da suite voltem a passar (`php artisan test`).

## 📚 Contexto
- Falha recorrente em testes unitários que envolvem `BusinessUnit` e seus escopos.
- Erro específico aponta para falta de tabela de traduções, indicando problema de migration ou factory state.

## 🕵️ Análise Profunda
### 🔍 Diagnóstico Inicial
- Falha aponta ausência da tabela `market_vertical_translations`.
- `MarketVerticalFactory` cria traduções via `MarketVerticalTranslation` model; migrations recentes precisam ser executadas.
- Possível necessidade de garantir migração nas suites (RefreshDatabase x schema dumps) ou ajustar factory/test para criar dependências.

## ✅ Checklist Macro
1. [ ] Reproduzir falha localmente (`php artisan test --filter=BusinessUnitScopesTest`)
2. [ ] Investigar causa raiz (migrations, factories, seeds, scopes)
3. [ ] Implementar correção (ajustes em migrations/factories/tests)
4. [ ] Atualizar/Adicionar testes se necessário
5. [ ] Executar `php artisan test` completo ou focado e validar
6. [ ] Registrar notas (Break Room + task) e mover task no fluxo


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações
| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:45 | 1.1.0 | AI-ÍcaroNebuloso / Junio | Adição de Contexto e Análise Profunda. |
| 2025-12-29 01:50 | 1.0.0 | AI-ÍcaroNebuloso | Criação inicial. |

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
- Task: `.ai-doc/tasks/55--new/AI-HOKAGE--TASK-20251229-004432-010-...`
- Teste: `tests/Unit/Models/BusinessUnitScopesTest.php`
- Factories: `database/factories/MarketVerticalFactory.php`, `BusinessUnitFactory.php`
- Migração: `database/migrations/2025_12_10_094231_create_market_vertical_translations_table.php`

## 🧭 Próximos Passos
1. Atualizar TODO list (feito)
2. Reproduzir falha e coletar insights adicionais
3. Implementar correção conforme diagnóstico


## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
