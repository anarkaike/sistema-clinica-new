---
type: analysis-rfc
title: Plano - Orion Controller Repos
owner: AI-SASUKE
date: 2025-12-28
status: in-progress
related_task: docs/10--tasks/33--in-dev/AI-SASUKE--TASK-20251228-orion-controller-repos.md
---

## 🎯 Objetivo
Escolher e aplicar um padrão consistente para controllers Orion que ainda injetam Repositories (ex.: `ServiceController`, `UserController`). Decidir entre remover dependências não utilizadas ou delegar corretamente a Services/Repositories, garantindo hooks (`beforeStore`, etc.) e documentação alinhada.

## ✅ Checklist
- [ ] Mapear todos os controllers Orion que ainda injetam repositories/services sem uso efetivo
- [ ] Definir critério (remover injeção ou usar via Service/Repository) e documentar decisão
- [ ] Implementar ajuste prático em pelo menos `ServiceController` e `UserController`
- [ ] Revisar `beforeStore`, `beforeUpdate` e similares para garantir consistência (sem dependências faltantes)
- [ ] Atualizar documentação da task + `O_QUE_FALTA` se aplicável
- [ ] Rodar `php artisan test` (ou suites relevantes) para validar
- [ ] Atualizar Break/Meet room e identidade após conclusão

## 🧠 Notas Rápidas
- Controllers que extendem `ResourceController` já têm query base própria; repositories só fazem sentido se houver métodos específicos.
- `ServiceController` injeta `ServiceService`, mas o ServiceService atual só chama `ServiceRepositoryInterface` de forma superficial.
- `UserController` injeta `UserService` e usa `UserService::buildUserQuery`; avaliar se repository deve ser usado ali ou se controller pode delegar totalmente.
- Precisamos revisar `docs/80--analyses-wip/O_QUE_FALTA.md` após a decisão.
