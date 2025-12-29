---
type: analysis-rfc
title: Plano - UsersSyncEdgeTest
owner: AI-SASUKE
date: 2025-12-28
status: in-progress
related_task: docs/10--tasks/33--in-dev/AI-SASUKE--TASK-20251228-10-correcao--phpunit--UsersSyncEdgeTest.md
---

## 🎯 Objetivo
Garantir que o `UsersSyncEdgeTest` rode com SQLite sem tentar manipular `sqlite_master`, preservando a validação de `deleted_since`.

## ✅ Checklist
- [x] Diagnosticar origem do `delete from sqlite_master`
- [x] Ajustar teardown/setup para truncar de forma compatível com SQLite
- [x] Revisar teste para garantir cenários de janela de deleção
- [x] Executar `php artisan test --filter=UsersSyncEdgeTest`
- [x] Rodar suíte de sync (`UsersSyncTest`, `UsersSyncEdgeTest`)
- [x] Atualizar task e documentar evidências

## 🧠 Notas Rápidas
- Verificar traits (`RefreshDatabase`, `DatabaseTransactions`) já importadas.
- Conferir helpers compartilhados em `Tests\Concerns` ou `Tests\Traits` utilizados por sync.
- Se alteração afetar outros testes, documentar no task file e revisar plano.
