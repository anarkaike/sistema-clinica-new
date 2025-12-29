---
type: analysis-rfc
title: Plano - Registration Security Test
owner: AI-SASUKE
date: 2025-12-28
status: in-progress
related_task: docs/10--tasks/33--in-dev/AI-SASUKE--TASK-20251228-01-registration-security-test.md
---

## 🎯 Objetivo
Revisar e corrigir os cenários do `UserRegistrationEdgeCasesTest`, garantindo que o registro de usuários crie memberships consistentes quando `role_id` é informado e que todas as constraints de segurança sejam respeitadas em PostgreSQL.

## ✅ Checklist
- [ ] Executar `php artisan test --filter=UserRegistrationEdgeCasesTest` para capturar falhas atuais
- [ ] Investigar fluxo de criação de usuário (controllers/services) focando em roles/memberships
- [ ] Ajustar factories/seeders necessários para rodar em Postgres (Membership, Role, Business, etc.)
- [ ] Corrigir implementação (se necessário) e adicionar asserts adicionais
- [ ] Reexecutar testes garantindo passagem e anexar logs
- [ ] Atualizar task, rooms e identidade conforme protocolo

## 🧠 Notas Rápidas
- Teste específico citado: `test_register_user_with_role_id_creates_membership_with_specific_role`.
- Verificar `UserService` ou `RegistrationService` para entender como `role_id` influencia o membership.
- Conferir se a factory de `Membership`/`Role` precisa do novo encadeamento Business → Unit já implementado. Ajustar se houver duplicidade de constraints únicas.
