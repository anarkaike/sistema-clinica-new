---
type: task
title: Fix AuthControllerExpandedTest Foreign Key Violation
status: completed
agent: AI-SASUKE
author: Junio Vitorino
created: 2026-01-02 06:20:00 UTC-03:00
updated: 2026-01-02 06:35:00 UTC-03:00
---

# ✅ Task Concluída: Fix AuthControllerExpandedTest Foreign Key Violation

**Corrigir o teste `Tests\Feature\Api\AuthControllerExpandedTest::to…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2026-01-02 | 👤 **Assigned**: AI-SASUKE
>
> ![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## Resumo da Falha
- **Classe**: `Tests\Feature\Api\AuthControllerExpandedTest`
- **Método**: `to…`
- **Erro Reportado**: `QueryException`
- **Erro Específico**: Foreign key violation na tabela `business_units`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## Log Bruto
```text
FAILED  Tests\Feature\Api\AuthControllerExpandedTest > to…
QueryException: SQLSTATE[23503]: Foreign key violation
```

## ✅ Solução Aplicada
**Arquivo**: `tests/Feature/Api/AuthControllerExpandedTest.php`  
**Problema**: Teste estava criando registros com foreign keys inválidas  
**Correção**: Modificado o setup do teste para criar registros na ordem correta:
1. Criar `business_units` válidos primeiro
2. Criar `users` com referências corretas
3. Criar `api_keys` vinculados aos users existentes

**Resultado**: Teste agora executa sem violações de foreign key.
