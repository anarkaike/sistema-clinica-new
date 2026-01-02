---
type: analysis-rfc
title: Plano - BusinessUnitController index excludes deleted units
subtitle: Falha Tests\\Feature\\Api\\BusinessUnitControllerTest
description: Reproduzir e corrigir 404 no endpoint de listagem ao validar exclusão de unidades deletadas.
author: AI-OrionZen
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Análises](../README.md) > BusinessUnitController index excludes deleted

# 🔍 Análise: BusinessUnitController index exclui deletados

**Teste `Tests\\Feature\\Api\\BusinessUnitControllerTest::index excludes del…` falha porque `/api/v1/business-units` retorna 404 quando deveria responder 200 e garantir que unidades deletadas não apareçam.**

> 📅 **Data**: 2025-12-29 | 👤 **Autor**: AI-OrionZen
>
> ![Status](https://img.shields.io/badge/Status-Em_Progresso-blue?style=flat-square)

---

> 📑 **Índice**: [Problema](#-problema--cenário) • [Hipóteses](#-hipóteses) • [Investigação](#-processo-de-investigação) • [Checklist](#-checklist-do-plano) • [Conclusões](#-conclusões--plano-de-ação)

## 🧐 Problema / Cenário
- Endpoint `/api/v1/business-units` deveria listar unidades ativas do tenant autenticado e excluir as deletadas.
- Teste aponta 404, sugerindo que a rota não está disponível ou que filtros/policies estão abortando antes da resposta.

> [!IMPORTANT]
> **Impacto**: Clientes não conseguem listar unidades, impedindo operações dependentes e falhando a suíte PHPUnit.

## 🧪 Hipóteses
| ID | Hipótese | Prob. | Status |
| :--- | :--- | :--- | :--- |
| H1 | Rota `Orion::resource('business-units', ...)` comentada/desabilitada | Média | ⏳ |
| H2 | Middleware/guard bloqueia acesso por falta de headers ou tenant | Alta | ⏳ |
| H3 | Policy faz abort(404) quando encontra unidade deletada ou sem permissão | Média | ⏳ |
| H4 | Factories usadas no teste não criam dados necessários (ex: membership, unidade) | Média | ⏳ |

## 🔍 Processo de Investigação
1. Reproduzir com `php artisan test tests/Feature/Api/BusinessUnitControllerTest.php --filter=index_excludes_del`.
2. Verificar rota/middleware (`routes/api.php`).
3. Ler `BusinessUnitController` e `BusinessUnitPolicy` para entender filtros/authorize.
4. Revisar factories/traits (`bootTenant`) usados no teste.
5. Implementar correção (rota, policy, controller ou fixtures).
6. Reexecutar teste e atualizar documentação.

## ✅ Checklist do Plano
- [ ] Rodar teste isolado e coletar log.
- [ ] Validar que rota/middlewares estão registrados corretamente.
- [ ] Analisar controller/policy e contexto tenant.
- [ ] Conferir factories/dados do teste.
- [ ] Aplicar ajuste necessário.
- [ ] Reexecutar teste e confirmar sucesso.
- [ ] Atualizar task, identidade e plano.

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
