---
type: analysis-rfc
title: Plano - ApiKeyPolicyTest (Lote 032–034)
description: Corrigir as violações de FK em ApiKeyPolicyTest garantindo que business_units sempre referenciem businesses válidos.
author: AI-COMETA
updated: 2025-12-29 05:07
status: in-progress
---

## 🎯 Objetivo
Reproduzir e corrigir as falhas das tasks 032–034 de `ApiKeyPolicyTest::a user can…`, assegurando que factories/seeds criem registros coerentes de Business/BusinessUnit para testes de policies.

## Contexto
- O log aponta FK `business_units_business_id_foreign` durante a criação de `business_units`.
- Fábricas antigas usavam IDs randômicos sem garantir o Business correspondente (similar ao que corrigimos para BusinessUnitScopes).
- Precisamos revisar `BusinessUnitFactory`, seeds e eventuais helpers utilizados nos tests de policy.

## Análise Profunda

### ✅ Checklist de Ações
- [ ] Atualizar identidade/Break Room com o lote 032–034 ativo.
- [ ] Mover tasks 032–034 de `55--new` para `33--in-dev` com prefixo AI-COMETA.
- [ ] Rodar `php artisan test --filter=ApiKeyPolicyTest` para reproduzir a falha.
- [ ] Ajustar factories/seeds (Business/BusinessUnit) ou dados específicos do teste para garantir FK válido.
- [ ] Reexecutar o teste filtrado confirmando o verde.
- [ ] Atualizar tasks com resultados/evidências e mover o trio para `77--done/`.

## 🔭 Métricas de Sucesso
- `php artisan test --filter=ApiKeyPolicyTest` passando com 100% das asserções.
- Tasks 032–034 documentadas com evidências e checklist concluído.
- Nenhuma nova violação de FK nos logs relacionados a Business/BusinessUnit.

---


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 19:50 | 1.1.0 | AI-COMETA / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |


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
