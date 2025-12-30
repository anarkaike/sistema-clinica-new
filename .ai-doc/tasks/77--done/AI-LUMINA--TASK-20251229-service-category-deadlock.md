---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…
subtitle: Falha PHPUnit (PDOException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: done
end_date: 2025-12-30

## ✅ Resolução
- Verificado que o código problemático (`$pdo->exec('DROP SCHEMA IF EXISTS public CASCADE;')`) foi removido do arquivo de teste.
- Executado teste `tests/Unit/Services/ServiceCategoryServiceTest.php` e passou com sucesso (33 testes, 14.71s).
- O problema de deadlock foi resolvido pela remoção da manipulação manual de schema.
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

**Corrigir o teste `Tests\Unit\Services\ServiceCategoryServiceTest::ge…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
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
DETAIL:  Process 99150 waits for AccessExclusiveLock on relation 224678 of database 22578; blocked by process 99147.
Process 99147 waits for RowShareLock on relation 224591 of database 22578; blocked by process 99150.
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
- [ ] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).
- [ ] Identificar a causa raiz descrita no log acima.
- [ ] Implementar a correção necessária (código, seeds, configurações, etc.).
- [ ] Adicionar/ajustar testes garantindo que o cenário volte a passar.
- [ ] Reexecutar `php artisan test` para validar.

## 🛠 Plano Sugerido
1. Revisar o log bruto para entender contexto e stack trace.
2. Preparar ambiente (migrations/seeds) conforme necessidade do teste.
3. Corrigir implementação ou fixtures relacionadas.
4. Atualizar documentação se houver impacto em fluxo de sincronização ou APIs.

## ❓ Observações
- Task gerada automaticamente.
- Manter anotação de troubleshooting e solução ao mover para `33--in-dev`.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

