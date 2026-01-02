---
type: analysis-rfc
title: Plano - BusinessUnitController index returns business units
subtitle: Falha Tests\\Feature\\Api\\BusinessUnitControllerTest
description: Corrigir retorno 404 ao listar unidades de negócio autenticadas.
author: AI-OrionZen
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Análises](../README.md) > BusinessUnitController index

# 🔍 Análise: BusinessUnitController index retorna 404

**Teste `Tests\\Feature\\Api\\BusinessUnitControllerTest::index returns business units` falha porque `/api/v1/business-units` responde 404 mesmo com token e `X-Business-Id`.**

> 📅 **Data**: 2025-12-29 | 👤 **Autor**: AI-OrionZen
>
> ![Status](https://img.shields.io/badge/Status-Em_Andamento-blue?style=flat-square)

---

> 📑 **Índice**: [Problema](#-problema--cenário) • [Hipóteses](#-hipóteses) • [Investigação](#-processo-de-investigação) • [Checklist](#-checklist-do-plano) • [Conclusão](#-conclusões--plano-de-ação)

## 🧐 Problema / Cenário
- Rota `/api/v1/business-units` deveria listar unidades para o tenant autenticado, mas retorna 404.
- Possíveis causas: rota desativada/commentada, binding incorreto, filtro tenant (TenantContext) sem business id, ou policy negando acesso.

> [!IMPORTANT]
> **Impacto**: API retorna 404 para clientes legítimos e falha nos testes de regressão.

## 🧪 Hipóteses
| ID | Hipótese | Probabilidade | Status |
| :--- | :--- | :--- | :--- |
| H1 | Rota `Orion::resource('business-units', ...)` comentada ou protegida por middleware diferente | Média | ⏳ |
| H2 | TenantContext não encontra `business_id` na requisição/index e o filtro resulta em query vazia/404 | Alta | ⏳ |
| H3 | Policy/authorize chama abort(404) ao não encontrar unidade do tenant | Média | ⏳ |
| H4 | Seeds/factories usados pelo teste não criam unidades associadas ao business/token | Média | ⏳ |

## 🔍 Processo de Investigação
1. Reproduzir falha com `php artisan test tests/Feature/Api/BusinessUnitControllerTest.php --filter=index_returns_busi`.
2. Revisar `routes/api.php` para confirmar registro da rota e middlewares.
3. Analisar `BusinessUnitController` + `ResourceController` para filtros TenantContext.
4. Conferir factories/seeders do teste (`BusinessUnitFactory`, helpers no trait de contexto) para garantir dados consistentes.
5. Ajustar rota/controller/policy ou fixtures conforme causa raiz.
6. Reexecutar teste isolado e relevante suite.

## ✅ Checklist do Plano
- [ ] Rodar teste isolado e capturar log.
- [ ] Validar rota e middlewares de `business-units` em `routes/api.php`.
- [ ] Revisar controller/policy para comportamento 404.
- [ ] Avaliar factories/traits usadas no teste.
- [ ] Implementar correção (rota, controller, policy ou fixtures).
- [ ] Reexecutar `php artisan test tests/Feature/Api/BusinessUnitControllerTest.php`.
- [ ] Atualizar task, plano e identidade.

## 💡 Conclusões & Plano de Ação
- Em aberto até completar investigação.


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI-OrionZen | Plano criado.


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
