---
type: analysis-rfc
title: Plano - Correção EvolutionServiceTest (falha market_verticals)
author: AI-SAKURA
date: 2025-12-28
status: in-progress
linked_task: docs/10--tasks/33--in-dev/AI-SAKURA--TASK-20251228-05-correcao--phpunit--EvolutionServiceTest.md
---

## 🎯 Objetivo
Restaurar a execução do `EvolutionServiceTest` garantindo que todas as migrations rodem corretamente no ambiente de testes em PostgreSQL.

## 📚 Contexto Rápido
- Teste falha ao tentar acessar `market_verticals`, indicando migrations não aplicadas ou ordem incorreta.
- Ambiente de testes agora utiliza PostgreSQL, então precisamos alinhar configurações (`phpunit.xml`, `database.php`, `.env.testing`).
- Serviço envolve integrações críticas com Evolution API; manter cobertura evita regressões em integrações externas.

## ✅ Checklist Operacional
- [x] Revisar configuração atual de banco para testes (`.env.testing`, `phpunit.xml`, `config/database.php`).
- [x] Confirmar se migrations estão sendo executadas antes dos testes (ex.: `RefreshDatabase`, `DatabaseMigrations`, comandos artisan).
- [x] Executar migrations manualmente no banco de teste e verificar existência de `market_verticals`.
- [x] Rodar `php artisan test --filter=EvolutionServiceTest` e coletar logs. _(Resultado: todos os testes marcados como skipped devido à ausência do pacote `spatie/laravel-data`, ver nota abaixo.)_
- [x] Documentar ajustes necessários (ex.: seeds obrigatórios, ordem de execuções) e atualizar task.
- [ ] Reexecutar suíte relacionada (ServiceCategoryFlowTest, UsersSync, etc.) se compartilhar setup.

## 🔍 Observações
- Se houver dependência de seeders específicos para Evolution, registrar e automatizar via `setUp()`.
- Caso identifiquemos comportamento repetido em outros testes, considerar criar doc incremental.

### Registro 2025-12-28 19:07
- Comando executado: `php artisan test --filter=EvolutionServiceTest`.
- Saída: 16 testes skipped com mensagem “Spatie LaravelData não instalado”.
- Ação: manter provider HTTP como implementação ativa enquanto dependência oficial não suporta PHP 8.5; documentar requisito futuro para reinstalar `spatie/laravel-data` assim que `mailersend/mailersend` oferecer suporte.
