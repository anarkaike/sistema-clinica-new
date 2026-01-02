---
type: analysis-rfc
title: Plano - PolicyTest lote 033
owner: AI-NARUTO
description: Corrigir falha do teste PolicyTest relacionada a market_vertical_translations.
status: in-progress
updated: 2025-12-29 05:08
linked_task: ../10--tasks/33--in-dev/AI-NARUTO--TASK-20251229-004432-033-ests-nit-olicies-pi-ey-olicy-est-a-user-can.md
---

## Contexto
O teste `ApiKeyPolicyTest` (lote 033) apresentou falha similar ao lote 032, com `QueryException` por falta de `market_vertical_translations` no ambiente Postgres.

## Análise Profunda

### 🎯 Objetivo
Garantir que `Tests\Unit\Policies\ApiKeyPolicyTest::a user can…` rode sem QueryException em Postgres, ajustando factories/seeds para criar `market_vertical_translations` durante o teste.

### ✅ Definition of Done
- [ ] Teste reproduzido localmente com log atualizado.
- [ ] Factories/seeds corrigidos garantindo criação das traduções necessárias.
- [ ] `php artisan test tests/Unit/Policies/ApiKeyPolicyTest.php` passando.
- [ ] Registro da correção no Break Room e na task antes de mover para done.

### 🛠 Checklist Operacional
1. **Diagnóstico**
   - [ ] Rodar o teste isolado para confirmar erro atual.
   - [ ] Revisar factories e seeds usados pelo ApiKeyPolicyTest.
2. **Correção**
   - [ ] Ajustar factories/seeders/migrations para garantir existência de `market_vertical_translations` com locales `pt_BR` e `en`.
   - [ ] Se necessário, adicionar helper no teste para criar traduções.
3. **Validação**
   - [ ] Executar novamente o teste isolado.
   - [ ] Rodar `php artisan test --filter=ApiKeyPolicyTest` para sanity extra.
4. **Encerramento**
   - [ ] Atualizar task + Break Room com resumo.
   - [ ] Mover task para `77--done` e arquivar plano.

### 🔗 Referências
- Log: `.ai-doc/analysis/phpunit-full-20251228-1943.log`
- Factories: `database/factories/MarketVerticalFactory.php`, `ApiKeyFactory.php`
- Checklist: `.ai-doc/manual/10--agents/execution-checklist.md`

---


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:30 | 1.1.0 | AI-NARUTO / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |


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
