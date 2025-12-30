---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…
subtitle: Falha PHPUnit (PDOException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-NARUTO
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\ServiceCategoryServiceTest::ge…

**Corrigir o teste `Tests\Unit\Services\ServiceCategoryServiceTest::ge…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-NARUTO
>
> ![Status](https://img.shields.io/badge/Status-Done-green?style=flat-square)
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
   - [x] Rodar o teste isolado para confirmar deadlock e novas falhas (schema duplicado, constraint).
   - [x] Investigar `tests/Unit/Services/ServiceCategoryServiceTest.php` focando em `setUp` e reset de schema.
   - [x] Verificar migrations/factories envolvidas em `ServiceCategory`.
2. **Correção**
   - [x] Remover recreação manual de schema e centralizar reset no trait `RefreshesPostgresDatabase`.
   - [x] Garantir unicidade nas factories (`Business`, `ServiceCategory`) e no helper `createBusiness`.
   - [x] Ajustar teste vazio para limpar `ServiceCategory` explicitamente antes da asserção.
3. **Validação**
   - [x] Rodar novamente o teste isolado.
   - [x] Rodar suíte relacionada (Services) para garantir ausência de regressões.
4. **Documentação & Fluxo**
   - [x] Atualizar task e plano `AI-NARUTO--PLAN-20251229-backlog-sweep.md`.
   - [x] Registrar status no Break Room.
   - [x] Movimentar a task para `77--done` sem prefixo ao finalizar.

## ✅ Resultados
- Removido o reset manual de schema do teste, delegando ao trait `RefreshesPostgresDatabase` com `db:wipe + baseRefreshTestDatabase`.
- Factories de `Business` e `ServiceCategory` agora geram nomes/slug únicos para evitar `UniqueConstraintViolation`.
- Helper `createBusiness()` atribui nome único e o cenário “sem categorias” limpa a tabela antes da asserção.
- `ServiceCategoryServiceTest` passa integralmente, garantindo ambiente estável para execuções paralelas.

### 📎 Evidências
- `php artisan test tests/Unit/Services/ServiceCategoryServiceTest.php`

### 🧾 Referências atualizadas
- `tests/Concerns/RefreshesPostgresDatabase.php`
- `database/factories/BusinessFactory.php`
- `database/factories/ServiceCategoryFactory.php`
- `tests/Unit/Services/ServiceCategoryServiceTest.php`


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

