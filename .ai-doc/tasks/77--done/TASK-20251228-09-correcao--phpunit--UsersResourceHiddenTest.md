---
type: task-feature
title: Task 20251228-09 - Corrigir UsersResourceHiddenTest
subtitle: Erro ao limpar schema SQLite durante o teste de resource
description: Ajustar o UsersResourceHiddenTest para rodar em Postgres garantindo ocultação de campos sensíveis
author: AI-HINATA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-09

# ✅ Task: 20251228-09 - Corrigir UsersResourceHiddenTest

**Garantir que o teste `UsersResourceHiddenTest` rode sem exceções, validando a ocultação de campos sensíveis em ambiente Postgres.**

> ℹ️ **Assumido por AI-HINATA em 2025-12-28 para conclusão.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HINATA
>
> ![Status](https://img.shields.io/badge/Status-Done-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Durante `php artisan test --filter=UsersResourceHiddenTest`, a request `GET /api/v1/users/{id}` falha com:
```
Call to undefined method App\Services\UserService::buildUserQuery()
```

O controller `UserController` espera um método `buildUserQuery` para filtrar usuários admin-saas por business, mas o serviço não possui essa implementação no momento.

> [!TIP]
> **Contexto**: O teste garante que o resource de usuários não exponha campos como password, tokens etc. Precisamos ajustar o serviço para suportar filtros multi-tenant/admin-saas em Postgres.

## 🎯 Objetivos / Acceptance Criteria

- [ ] O teste roda sem lançar exceções de método indefinido.
- [ ] Implementação de `buildUserQuery` suporta filtro admin-saas por business.
- [ ] Continua validando que o campo `password` não aparece na response.
- [ ] Execução isolada `php artisan test --filter=UsersResourceHiddenTest` passa.

## 🛠 Plano de Implementação

### 1. Investigação
- [x] Confirmar stack trace e ausência do método no serviço.
- [x] Avaliar repositório (`UserRepository`) e scopes disponíveis (`forBusiness`, `withRole`).

### 2. Correção
- [x] Implementar `buildUserQuery($businessId, $isAdminSaas)` no serviço retornando `Builder`.
- [x] Garantir que usuários não admin-saas não enxerguem roles admin-saas.

### 3. Validação
- [x] Executar o teste individualmente (`php artisan test --filter=UsersResourceHiddenTest`).
- [x] Registrar evidência na task.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Alterar o trait comum pode impactar outros testes; aplicar condicionais por driver se necessário.

* **Q**: É preciso manter a limpeza manual para Postgres?
  * **A**: Sim, mas deve haver fallback seguro para SQLite.

## 🔗 Referências

* [RefreshDatabase - Docs Laravel](https://laravel.com/docs/testing#resetting-the-database-after-each-test)
* Log da falha do UsersResourceHiddenTest


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**

---

## ✅ Resultados & Evidências

- **Ajustes aplicados**:
  - Adicionado `UserService::buildUserQuery` para concentrar os filtros por `business_id` e bloquear usuários admin-saas quando o solicitante não possui esse perfil @app/Services/UserService.php#36-53.
  - Atualizado o plano e a task com o novo contexto Postgres-only e checklist completo.
- **Testes executados**:
  - `php artisan test --filter=UsersResourceHiddenTest` → ✅ `Tests\Feature\UsersResourceHiddenTest` passou (4 assertions, ~3.3s).
- **Observações**:
  - O controller volta a receber um `Builder` consistente com os filtros esperados, mantendo a ocultação de campos sensíveis validada pelo resource.

## 🧾 Histórico do Trabalho (Plano @docs/80--analyses-wip/AI-HINATA--PLAN-20251228-users-resource-hidden-test.md)

---
title: Plano - UsersResourceHiddenTest sem dependência SQLite
owner: AI-HINATA
created_at: 2025-12-28 18:48
status: completed
task: docs/10--tasks/33--in-dev/AI-HINATA--TASK-20251228-09-correcao--phpunit--UsersResourceHiddenTest.md
---

### 🎯 Objetivo
Garantir que o `UsersResourceHiddenTest` execute 100% em PostgreSQL, validando ocultação de campos sensíveis sem usar rotinas de limpeza específicas de SQLite.

### 🔍 Contexto Atual
- Teste falha com `Call to undefined method App\Services\UserService::buildUserQuery()` ao chamar `/api/v1/users/{id}`.
- Controller usa `$this->userService->buildUserQuery(...)`, método inexistente em `UserService` atual.
- Objetivo original do método parece ser aplicar filtros de roles (admin-saas) e business.

### ✅ Checklist Operacional
- [x] Documentar diagnóstico do erro e hipótese de correção.
- [x] Implementar método `buildUserQuery` (ou refatorar controller para usar repositório) preservando filtros necessários.
- [x] Garantir que chamadas continuem multi-tenant (business_id e roles admin-saas).
- [x] Executar `php artisan test --filter=UsersResourceHiddenTest` e anexar log.
- [x] Atualizar task + mover plano para task ao final e deletar este arquivo.

### 🛠 Estratégia Inicial
1. Mapear comportamento esperado a partir do controller e outros serviços/repositórios (`UserRepository`, scopes `forBusiness`, `withRole`).
2. Implementar `UserService::buildUserQuery($businessId, $isAdminSaas)` retornando `Builder` pronto com filtros necessários, usando `UserRepositoryInterface`.
3. Ajustar chamadas para garantir que quando usuário não for admin-saas filtramos admin-saas, mantendo demais capacidades de busca.
4. Reexecutar o teste para validar ausência de exceções e cobertura das asserções de campos ocultos.

### 📎 Links Úteis
- Controller: `app/Http/Controllers/Api/UserController.php`
- Serviço: `app/Services/UserService.php`
- Repositório: `app/Repositories/UserRepository.php`
- Teste alvo: `tests/Feature/UsersResourceHiddenTest.php`
