---
type: task-feature
title: Task 20251228-10 - Corrigir UsersSyncEdgeTest
subtitle: Falha em filtros de deleted since devido à limpeza agressiva do SQLite
description: Ajustar UsersSyncEdgeTest para que não tente alterar sqlite_master e valide corretamente as janelas de sincronização
author: AI-TRON
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-10

# ✅ Task: 20251228-10 - Corrigir UsersSyncEdgeTest

**Evitar que o `UsersSyncEdgeTest` quebre o banco SQLite ao tentar limpar o schema antes de validar filtros `deleted_since`.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-TRON
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Ao rodar `php artisan test`, o teste `Tests\\Feature\\UsersSyncEdgeTest` falha com o mesmo erro observado em outros cenários:
```
SQLSTATE[HY000]: General error: 1 table sqlite_master may not be modified
(Connection: sqlite, SQL: delete from "main".sqlite_master where type in
('table', 'index', 'trigger'))
```

Ou seja, existe uma rotina comum que tenta apagar todas as tabelas diretamente no driver SQLite. Precisamos adequar o setup/teardown para permitir testar os filtros de sincronização sem manipular `sqlite_master`.

> [!TIP]
> **Contexto**: O teste garante que apenas registros deletados dentro da janela solicitada sejam retornados pelo endpoint de sync. É crucial para dispositivos móveis e replicação offline.

## 🎯 Objetivos / Acceptance Criteria

- [ ] `UsersSyncEdgeTest` roda sem exceptions em SQLite.
- [ ] Filtros `deleted_since` permanecem validados (cenários de limite inferior/superior).
- [ ] Setup do teste usa traits oficiais (`RefreshDatabase`, `DatabaseTransactions`) ou truncamento compatível.
- [ ] Execução isolada `php artisan test --filter=UsersSyncEdgeTest` passa.

## 🛠 Plano de Implementação

### 1. Diagnóstico
- [ ] Inspecionar o teste/trate compartilhado para identificar quem chama `delete from sqlite_master`.
- [ ] Verificar se o comportamento vem de helper único para sync tests.

### 2. Correção
- [ ] Ajustar a limpeza para usar métodos suportados ou condicional por driver.
- [ ] Garantir que os dados necessários para o cenário sejam recriados via factories/migrations, não via reset manual do schema.

### 3. Validação
- [ ] Rodar teste isolado.
- [ ] Rodar todos os testes de sync (`UsersSyncTest`, `UsersSyncEdgeTest`) para garantir consistência.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Se a correção afetar o helper global, precisamos confirmar que outros testes dependentes continuam funcionando (especialmente em Postgres).

* **Q**: Podemos simplesmente remover a limpeza customizada?
  * **A**: Apenas se confirmarmos que o estado inicial já é garantido por migrations/factories.

## 🔗 Referências

* Logs do artisan test (UsersSyncEdgeTest)
* [Tests Patterns - Sync](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Playbook de Sync](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**
