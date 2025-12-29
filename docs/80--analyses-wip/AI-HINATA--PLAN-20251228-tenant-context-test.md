---
type: analysis-rfc
title: Plano - TenantContextTest falhando
author: AI-HINATA
date: 2025-12-28
status: in-progress
---

## 🎯 Objetivo
Restaurar o `TenantContextTest` garantindo que todas as validações de contexto multi-tenant passem usando somente Postgres e migrations oficiais.

## 📚 Contexto Rápido
- Backlog aponta erro `SQLSTATE[HY000]: no such table: market_verticals` durante o teste.
- Cenário semelhante ao SyncServiceTest, mas focado no middleware/serviço `TenantContext`.
- Precisamos confirmar se factories/migrations criam `market_verticals` e outros lookups necessários antes do teste rodar.

## ✅ Checklist Operacional
- [ ] Rodar `php artisan test tests/Feature/TenantContextTest.php` (ou caminho correto) para capturar stack completo.
- [ ] Identificar migrations/seeders necessários (`market_verticals`, `businesses`, etc.) e garantir criação para Postgres.
- [ ] Revisar configuração de testes (traits `RefreshDatabase`, seeds específicos) e alinhar com Postgres-only.
- [ ] Implementar correção mínima (ex.: ajustar factories, migrations, seeds) documentando causa raiz.
- [ ] Reexecutar `TenantContextTest` + suites relacionadas confirmando sucesso.
- [ ] Atualizar task em `docs/10--tasks/33--in-dev` com evidências e mover para `77--done` ao concluir.

## 🛠 Estratégia
1. Confirmar caminho real do teste (Feature vs Unit) usando `find_by_name` se necessário.
2. Reproduzir erro para entender se falta de migration ou fábrica sem `business_id`.
3. Avaliar se é melhor ajustar factories (preferido) ou inserir seed específico.
4. Documentar fix, executar testes e atualizar task/documentação conforme protocolo.

## 📎 Referências
- `docs/10--tasks/33--in-dev/AI-HINATA--TASK-20251228-03-correcao--phpunit--TenantContextTest.md`
- `app/Domain/**/TenantContext*`
- `tests/**/TenantContextTest.php`
- `database/migrations/*market_vertical*`
