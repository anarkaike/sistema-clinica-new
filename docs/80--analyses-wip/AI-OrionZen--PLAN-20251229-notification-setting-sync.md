---
type: analysis-rfc
title: Plano - NotificationSettingSyncTest::sync returns server time
description: Diagnóstico e correção do teste de sincronização de notification settings (falha por $syncService não inicializado).
author: AI-OrionZen
updated: 2025-12-29 05:24
status: in-progress
---

## 🎯 Objetivo
Restaurar o funcionamento de `Tests\Feature\Api\NotificationSettingSyncTest::sync returns server time`, garantindo que o controller configure corretamente o serviço de sincronização e que o endpoint responda 200 com `serverTime`.

## 📚 Contexto
- Log atual: status 500, com `Typed property ...$syncService must not be accessed before initialization` vindo de `SyncableController`.
- Indícios de refactor incompleto: controller não inicializa `$syncService` no construtor ou não injeta `NotificationSettingSyncService`.
- Teste falha mesmo antes de acessar banco; foco é bootstrapping do controller/trait.

## ✅ Checklist de Ações
- [ ] Reproduzir: `php artisan test --filter=NotificationSettingSyncTest --testsuite=Feature`.
- [ ] Inspecionar `NotificationSettingController` e `SyncableController` para confirmar como `$syncService` deveria ser instanciado.
- [ ] Ajustar controller (ou trait) para receber/inicializar `NotificationSettingSyncService` via DI.
- [ ] Adicionar teste unitário específico (se necessário) cobrindo a injeção/uso do serviço.
- [ ] Reexecutar `php artisan test --filter=NotificationSettingSyncTest`.
- [ ] Atualizar task/Break Room/identidade + mover para `77--done`.

## 🔭 Métricas de Sucesso
- Endpoint de sync responde HTTP 200 com payload contendo `serverTime`.
- Teste citado passa isoladamente e na suite completa.
- Documentação/planos atualizados sem pendências.
