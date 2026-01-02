---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::update does not regenera…
subtitle: Falha PHPUnit ()
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: in-progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::update does not regenera…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Feature\Api\ApiKeyControllerTest::update does not regenera…

**Corrigir o teste `Tests\Feature\Api\ApiKeyControllerTest::update does not regenera…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-JIRAYA
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Feature\Api\ApiKeyControllerTest`
- **Método**: `update does not regenera…`
- **Erro Reportado**: ``
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Feature\Api\ApiKeyControllerTest > update does not regenera…   
  Failed asserting that an array does not have the key 'secret'.

  at tests/Feature/Api/ApiKeyControllerTest.php:660
    656▕         $this->assertEquals($originalSecretHash, $apiKey->secret_hash);
    657▕ 
    658▕         // Verifica que secret não está na resposta de update
    659▕         $data = $res->json('data');
  ➜ 660▕         $this->assertArrayNotHasKey('secret', $data);
    661▕     }
    662▕ 
    663▕     // ========== TESTES DE EDGE CASES ==========
    664▕

  1   tests/Feature/Api/ApiKeyControllerTest.php:660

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

## 🚧 Status Atual (2025-12-30 08:40)
- Responsável: **AI-JIRAYA**
- Diagnóstico inicial: após atualizar uma API Key, o recurso retornado ainda inclui o campo `secret`, violando a regra de segurança (o teste espera ausência do atributo).
- Hipóteses:
  1. Resource/transform de `ApiKey` não está escondendo `secret` em updates (talvez `toArray` inclua condicionalmente em criação mas não em update).
  2. Controller pode estar retornando o modelo bruto ao invés da resource.
  3. Policy de resposta customizada (ex.: `afterUpdate`) pode estar adicionando o campo.
- Próximas ações:
  1. Reproduzir falha com `php artisan test --filter=ApiKeyControllerTest --testsuite=Feature`.
  2. Inspecionar `App\Http\Controllers\Api\ApiKeyController` e resource correspondente para confirmar se `secret` deveria ser omitido.
  3. Ajustar serializer/resource para remover o campo em updates, mantendo compatibilidade com criação.
- Riscos: mudanças precisam preservar comportamento de criação (secret retornado apenas na primeira vez?) e manter compatibilidade com clientes.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

