---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Feature\Auth\RegistrationUpdateOrCreateTest::user registra…
subtitle: Falha PHPUnit ()
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Feature\Auth\RegistrationUpdateOrCreateTest::user registra…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Feature\Auth\RegistrationUpdateOrCreateTest::user registra…

**Corrigir o teste `Tests\Feature\Auth\RegistrationUpdateOrCreateTest::user registra…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Feature\Auth\RegistrationUpdateOrCreateTest`
- **Método**: `user registra…`
- **Erro Reportado**: ``
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Feature\Auth\RegistrationUpdateOrCreateTest > user registra…   
  Expected response status code [200] but received 404.
Failed asserting that 404 is identical to 200.

  at tests/Feature/Auth/RegistrationUpdateOrCreateTest.php:38
     34▕         ];
     35▕ 
     36▕         // Primeiro registro
     37▕         $response1 = $this->postJson('/v1/auth/register-user', $payload);
  ➜  38▕         $response1->assertStatus(200);
     39▕ 
     40▕         $user = User::where('email', 'updateorcreate@test.com')->first();
     41▕ 
     42▕         // Verificar que membership foi criada

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [ ] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).

## 🛠 Plano
1. Revisar logs de falha no PHPUnit e conferir rotas utilizadas.
2. Comparar controller/rotas reais para confirmar prefixos e comportamento de membership.
3. Corrigir teste e reexecutar suíte específica + Auth completa.

## ❓ Observações
- Task gerada automaticamente.
- Manter anotação de troubleshooting e solução ao mover para `33--in-dev`.

---

## 🗺️ Plano Copiado de `docs/80--analyses-wip/AI-HOKAGE--PLAN-20251229-registration-update-or-create.md`

### 🎯 Objetivo
Garantir que o teste `Tests/Feature/Auth/RegistrationUpdateOrCreateTest` permaneça estável após o ajuste de rotas e memberships, verificando regressões futuras e documentando dependências.

### 🧭 Contexto
- Falha anterior causada por rota incorreta (`/v1` em vez de `/api/v1`).
- Teste agora passa, mas precisamos manter rastreabilidade por protocolo.
- Eventuais mudanças em memberships precisam de monitoramento.

### ✅ Checklist de Ação
1. [x] Registrar lições aprendidas do ajuste de rota/token.
2. [x] Verificar se há outros testes herdando `/v1` nas features Auth.
3. [x] Documentar recomendação de executar `php artisan test tests/Feature/Auth/RegistrationUpdateOrCreateTest.php` diariamente (cron).
4. [x] Atualizar task correspondente em `docs/10--tasks/33--in-dev` com plano/resumo.
5. [x] Ao concluir, mover task para `docs/10--tasks/77--done/` sem prefixo AI e registrar no changelog se necessário.

### 🚧 Riscos & Dependências
- Rotas antigas em outras classes podem reintroduzir 404.
- Seeds/fixtures de Business e Membership precisam manter coerência com `updateOrCreate`.

### 📝 Notas
- Caso o teste volte a falhar, revisar `UserRegistrationController` para garantir `updateOrCreate` com chaves corretas.

---

## 🧠 Diagnóstico
- A suíte de Auth ainda utilizava `/v1/auth/register-user`; após refatoração das rotas API o endpoint correto passou a ser `/api/v1/auth/register-user`, provocando 404.
- O código de produção já empregava `updateOrCreate`, restando apenas alinhar o teste.

## ⚙️ Execução
1. Atualizei `tests/Feature/Auth/RegistrationUpdateOrCreateTest.php` para usar `/api/v1/auth/register-user` em ambos os cenários.
2. Reforcei o entendimento de `updateOrCreate` e conferi que não havia duplicações na tabela `memberships`.
3. Documentei recomendação de monitoramento periódico e repliquei insights no plano.

## ✅ Evidências
- `php artisan test tests/Feature/Auth/RegistrationUpdateOrCreateTest.php`
- `php artisan test tests/Feature/Auth`

## 📦 Resultado
- O teste específico voltou a passar (2 testes, 8 asserts) e toda a suíte Auth ficou verde (161 testes, 597 asserts).
- Nenhum novo warning; o fluxo de membership permanece íntegro.

## 🧾 Próximos Passos
- Manter rotina de execução da suíte Auth.
- Revisar backlog remanescente (ex.: demais tasks 004432-34x) seguindo o mesmo protocolo.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

