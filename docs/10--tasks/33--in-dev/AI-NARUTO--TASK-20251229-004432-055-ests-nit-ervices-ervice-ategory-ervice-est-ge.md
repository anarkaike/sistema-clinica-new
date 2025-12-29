---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…
subtitle: Falha PHPUnit (PDOException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-NARUTO
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

**Corrigir o teste `Tests\Unit\Services\ServiceCategoryServiceTest::ge…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-NARUTO
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Services\ServiceCategoryServiceTest`
- **Método**: `ge…`
- **Erro Reportado**: `PDOException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Services\ServiceCategoryServiceTest > ge…  PDOException   
  SQLSTATE[40P01]: Deadlock detected: 7 ERROR:  deadlock detected
DETAIL:  Process 99703 waits for AccessExclusiveLock on relation 224655 of database 22578; blocked by process 99557.
Process 99557 waits for AccessShareLock on relation 224591 of database 22578; blocked by process 99703.
HINT:  See server log for query details.

  at tests/Unit/Services/ServiceCategoryServiceTest.php:41
     37▕             $user = $config['username'] ?? 'postgres';
     38▕ 
     39▕             // Recria o schema public para evitar objetos de outros owners
     40▕             $pdo = \DB::connection($connection)->getPdo();
  ➜  41▕             $pdo->exec('DROP SCHEMA IF EXISTS public CASCADE;');
     42▕             $pdo->exec('CREATE SCHEMA public AUTHORIZATION "'.$user.'";');
     43▕             $pdo->exec('SET search_path TO public;');
     44▕ 
     45▕             $this->artisan('migrate:fresh', ['--database' => 'pgsql', '--force' => true]);

  1   tests/Unit/Services/ServiceCategoryServiceTest.php:41

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [ ] Reproduzir a falha localmente usando `php artisan test tests/Unit/Services/ServiceCategoryServiceTest.php`.
- [ ] Eliminar deadlock causado por recreação manual do schema/public.
- [ ] Garantir que `ServiceCategoryService` use transações/migrations sem competir por locks.
- [ ] Atualizar testes/fixtures conforme necessário para estabilizar o cenário.
- [ ] Registrar evidências (logs, comandos) na task e plano.
- [ ] Reexecutar `php artisan test tests/Unit/Services/ServiceCategoryServiceTest.php` e anexar resultado.

## 🛠 Plano de Implementação
1. **Diagnóstico**
   - [ ] Rodar o teste isolado para confirmar deadlock.
   - [ ] Investigar `tests/Unit/Services/ServiceCategoryServiceTest.php` focando em `setUp` e reset de schema.
   - [ ] Verificar migrations/factories envolvidas em `ServiceCategory`.
2. **Correção**
   - [ ] Remover recreação manual de schema ou mover para helper compartilhado que evite locks (ex.: `DROP SCHEMA` pode ser substituído por `artisan migrate:fresh` com conexão isolada).
   - [ ] Se necessário, criar transação ou usar `DatabaseTransactions`/`RefreshDatabase`.
   - [ ] Ajustar `ServiceCategoryService` para não abrir múltiplos `migrate:fresh`.
3. **Validação**
   - [ ] Rodar novamente o teste isolado.
   - [ ] Rodar suíte relacionada (Services) para garantir ausência de regressões.
4. **Documentação & Fluxo**
   - [ ] Atualizar task e plano `AI-NARUTO--PLAN-20251229-backlog-sweep.md`.
   - [ ] Registrar status no Break Room.
   - [ ] Preparar movimentação para `77--done` sem prefixo ao finalizar.
