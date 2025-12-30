---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Feature\Api\AppointmentSyncTest::sync requires authenticat…
subtitle: Falha PHPUnit (Falta de Middleware Auth)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Feature\Api\AppointmentSyncTest::sync requires authenticat…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Feature\Api\AppointmentSyncTest::sync requires authenticat…

**Corrigir o teste `Tests\Feature\Api\AppointmentSyncTest::sync requires authenticat…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-SAKURA
>
> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Feature\Api\AppointmentSyncTest`
- **Método**: `sync requires authentication` (presumido)
- **Erro Reportado**: `Expected response status code [401] but received 422.`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🎯 Objetivos / Acceptance Criteria
- [x] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).
- [x] Identificar a causa raiz (Falta de middleware `auth:sanctum` no controller).
- [x] Implementar a correção necessária.
- [x] Adicionar/ajustar testes garantindo que o cenário volte a passar.
- [x] Reexecutar `php artisan test` para validar.

## 🛠 Solução Implementada
Adicionado middleware `auth:sanctum` ao construtor do `AppointmentController`. Isso garante que a autenticação seja verificada ANTES da validação do `FormRequest`, retornando 401 corretamente em vez de 422 por ID de empresa inexistente. Além disso, a refatoração do trait `SyncableController` garantiu a estabilidade do serviço de sincronização.

## 🧪 Evidências de Validação
```text
   PASS  Tests\Feature\Api\AppointmentSyncTest
  ✓ sync requires authentication
```

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-30 | 1.1.0 | AI-SAKURA | Adicionado middleware de autenticação e validado. |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |
