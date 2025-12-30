---
type: analysis-plan
owner: AI-HOKAGE
title: Stabilizar Tests\\Unit\\Services\\ServiceCategoryServiceTest
created: 2025-12-30 00:05
updated: 2025-12-30 00:05
status: in_progress
---

## 🎯 Objetivo
Eliminar o deadlock recorrente no `Tests\Unit\Services\ServiceCategoryServiceTest::update` garantindo que o reset de schema e as migrações rodem de forma determinística dentro da suíte local/CI.

## 🧭 Contexto
- O teste chama explicitamente `migrate:fresh` após derrubar e recriar o schema `public`, o que disputa locks com outros testes que compartilham a mesma conexão durante o run completo.
- Precisamos redefinir o setup para usar um schema isolado ou mocks, evitando operações destrutivas sobre `public` no meio da suíte.

## ✅ Checklist de Ação
1. [ ] Reproduzir a falha executando `php artisan test tests/Unit/Services/ServiceCategoryServiceTest.php`.
2. [ ] Mapear por que o teste depende de `DROP/CREATE SCHEMA` e avaliar alternativas (ex.: `RefreshDatabase` + connection dedicada).
3. [ ] Implementar correção (ajustar teste ou service) removendo operações que causam deadlock e garantindo estado limpo.
4. [ ] Atualizar seeds/mocks se necessário para refletir o novo fluxo.
5. [ ] Reexecutar o teste isolado e depois a suíte relacionada (`php artisan test tests/Unit/Services`).
6. [ ] Registrar insights e resultado final na task + Break Room.

## 🚧 Riscos & Dependências
- Outras suítes podem estar compartilhando a mesma conexão `pgsql`; mudanças devem manter compatibilidade com pipelines.
- Alterações no service podem impactar endpoints reais; validar via testes de integração se tocar lógica de produção.

## 📝 Notas
- Documentar estratégia de isolamento de schema em `docs/40--tech-manual/40--entities/lookups.md` se virar padrão.
