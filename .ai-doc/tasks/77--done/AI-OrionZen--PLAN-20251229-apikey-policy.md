---
type: analysis-rfc
title: Plano - ApiKeyPolicyTest (foreign key em BusinessUnit)
description: Checklist para corrigir o teste `Tests\Unit\Policies\ApiKeyPolicyTest::a user can...` garantindo integridade de `business_id`.
author: AI-OrionZen
updated: 2025-12-29 05:15
status: in-progress
---

## Contexto
Falha ocorre ao usar `BusinessUnitFactory` que cria `business_id` randômico sem garantir Business existente. Teste é unitário de policy, mas envolve criação de `BusinessUnit` ligado à `Business`. Precisamos ajustar factories/fixtures para sempre ter `business_id` válido (Eloquent relationship ou helper).

## Análise Profunda

### 🎯 Objetivo
Eliminar a `QueryException` causada por `business_units.business_id` sem correspondente em `businesses` durante `ApiKeyPolicyTest`.

### ✅ Checklist de Ações
- [x] Reproduzir: `php artisan test --filter=ApiKeyPolicyTest`.
- [x] Inspecionar factories (`BusinessUnitFactory`, `BusinessFactory`) e seeds usados pelos testes.
- [x] Ajustar factory para sempre associar `BusinessUnit` a `Business::factory()` válido.
- [x] Verificar se outros testes dependem do comportamento antigo (grep por `BusinessUnit::factory()`).
- [x] Reexecutar `php artisan test --filter=ApiKeyPolicyTest` e, se necessário, suíte relacionada.
- [ ] Atualizar task em `.ai-doc/tasks/33--in-dev/...034...md` com diagnóstico e correções.
- [ ] Registrar nota no Break Room sobre alteração de factories (impacto global).

### 🔭 Métricas de Sucesso
- `Tests\Unit\Policies\ApiKeyPolicyTest` passa sem exceções.
- Factories consistentes evitando FK inválida para `business_units`.
- Task movida para `77--done` com documentação completa.


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:30 | 1.1.0 | AI-OrionZen / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |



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
