---
type: analysis-rfc
title: Plano - BusinessUnitScopesTest 013
owner: AI-SASUKE
date: 2025-12-29
status: done
related_task: .ai-doc/tasks/33--in-dev/AI-SASUKE--TASK-20251229-004432-013-ests-nit-odels-usiness-nit-copes-est-scope.md
---

## 🎯 Objetivo
Restabelecer o funcionamento do `Tests\Unit\Models\BusinessUnitScopesTest` (caso 013), corrigindo a dependência ausente da tabela `market_vertical_translations` e garantindo que o escopo testado funcione no Postgres de CI.

## 📚 Contexto Rápido
- Falha reportada por `phpunit-full-20251228-1943.log` com `SQLSTATE[42P01]` indicando ausência da tabela de traduções.
- Suites recentes confirmam que alguns factories/seeders de `MarketVertical` foram normalizados, mas este teste unitário ainda depende de dados fantasma.
- Devemos evitar gambiarras: preferir factories consistentes ou uso de `DatabaseMigrations` apropriado ao escopo do teste.

## ✅ Checklist
- [x] Reproduzir falha local com `php artisan test tests/Unit/Models/BusinessUnitScopesTest.php --filter scope`. *(Não reproduziu — indicou necessidade de rodar suíte completa; documentado no plano)*
- [x] Inspecionar factory/seeders usados pelo teste e verificar se criam `market_vertical_translations`.
- [x] Ajustar migrations/seeders/factories ou mock para garantir a tabela e registros necessários. *(Criado `tests/CreatesApplication` + ajuste em `Tests\TestCase` para carregar migrations antes dos testes)*
- [x] Rodar novamente o teste unitário validando sucesso. *(`php artisan test tests/Unit/Models` ⇒ 83 passed/256 assertions)*
- [ ] Atualizar Break Room + identidade após correção.
- [ ] Referenciar alterações no changelog/plano, se aplicável.

## 🧪 Diagnóstico Inicial
```
SQLSTATE[42P01]: Undefined table: 7 ERROR: relation "market_vertical_translations" does not exist
select * from "market_vertical_translations" where "locale" in (pt_BR, en)
```
Suspeita: migrations de traduções são conditionais ou não executadas nos testes unitários porque a suite não roda migrations completas antes do teste. Precisamos entender se a tabela faz parte de package (Spatie Translatable?) e garantir criação temporária.

## 🔍 Investigação Planejada
1. Ler `tests/Unit/Models/BusinessUnitScopesTest.php` para mapear setUp e dependências.
2. Revisar migrations em `database/migrations/*market_vertical*` e factories relacionadas.
3. Confirmar se `MarketVerticalTranslation` usa tabela custom sem migration carregada.
4. Definir solução mínima:
   - (a) Ajustar migrations executadas em `tests/TestCase.php` ou
   - (b) Criar migration fake para testes (preferível se tabela for dinamicamente criada em runtime) ou
   - (c) Adaptar scope para usar relationship disponível.
5. Documentar decisão no plano e aplicar fix.

## 🗒 Notas / Links Úteis
- Log completo: `.ai-doc/analysis/phpunit-full-20251228-1943.log`.
- Factories alvo: `database/factories/BusinessUnitFactory.php`, `MarketVerticalFactory`, `MarketVerticalTranslationFactory` (verificar existência).
- Migrations candidatas: procurar por `market_vertical` e `translations`.

## 🚦 Status Atual
Correção aplicada: bootstrap de testes ajustado para carregar todas as migrations. Suíte `tests/Unit/Models` passando em Postgres.



## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |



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
