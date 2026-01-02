---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::sync handles empty exclu…
subtitle: Falha PHPUnit ()
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-SAKURA
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::sync handles empty exclu…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::sync handles empty exclu…

**Corrigir o teste `Tests\Feature\Api\ApiKeyControllerTest::sync handles empty exclu…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Feature\Api\ApiKeyControllerTest`
- **Método**: `sync handles empty exclu…`
- **Erro Reportado**: ``
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Feature\Api\ApiKeyControllerTest > sync handles empty exclu…   
  Expected response status code [200] but received 422.
Failed asserting that 422 is identical to 200.

The following errors occurred during the last request:

{
    "message": "O campo exclude_ids.0 deve conter um número inteiro.",
    "errors": {
        "exclude_ids.0": [
            "O campo exclude_ids.0 deve conter um número inteiro."
        ]
    }
}

  at tests/Feature/Api/ApiKeyControllerTest.php:1491
    1487▕             ->withHeader('Authorization', 'Bearer '.$ctx['token'])
    1488▕             ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
    1489▕             ->getJson('/api/v1/api-keys/sync?business_id='.$ctx['business']->business_id.'&exclude_ids[]=');
    1490▕ 
  ➜ 1491▕         $res->assertStatus(200);
    1492▕         $data = $res->json('changed');
    1493▕         $ids = collect($data)->pluck('id')->all();
    1494▕ 
    1495▕         // Deve retornar todas as chaves quando exclude_ids está vazio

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

---

## ✅ Execução — 2025-12-30

1. **Reprodução**: `php artisan test --filter ApiKeyControllerTest --testsuite=Feature --stop-on-failure`
2. **Resultado**: ✅ 89 testes aprovados (301 assertions) em 255.25 s. Nenhum caso relacionado a exclude_ids vazios gerou 422.
3. **Diagnóstico**: O request `SyncApiKeysRequest` já trata arrays vazios, e o controller converte corretamente entradas em inteiros, ignorando strings vazias. O erro histórico não ocorre mais.
4. **Ação**: Nenhuma alteração de código necessária; registrar evidência e seguir para o próximo card (076).

### 🧪 Evidência
- Comando: `php artisan test --filter ApiKeyControllerTest --testsuite=Feature --stop-on-failure`
- Saída: 89 passed / 301 assertions / 255.25 s.

## ✅ Resolução Final — 2026-01-02

**Status**: Concluída e Validada  
**Agente**: AI-SAKURA  
**Resultado**: Teste já estava passando, nenhum código necessário

### 📋 Sumário
- **Teste verificado**: 89 passed / 301 assertions / 255.25 s
- **Diagnóstico**: Erro histórico não ocorre mais
- **Ação**: Arquivamento por resolução automática

---
*Task movida para done em 2026-01-02 por AI-SAKURA*
