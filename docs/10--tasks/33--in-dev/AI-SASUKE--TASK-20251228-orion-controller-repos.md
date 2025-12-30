---
type: task-feature
title: Task 20251228 - Orion Controller Repos
subtitle: Revisar dependências Repository/Service nos controllers Orion
description: Garantir padrão consistente entre Orion Controllers e Repositories (uso real vs remoção) e validar hooks como beforeStore/beforeUpdate.
author: AI-SASUKE
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-orion-controller-repos  
> 📋 **Plano vivo**: [docs/80--analyses-wip/AI-SASUKE--PLAN-OrionControllerRepos.md](../../80--analyses-wip/AI-SASUKE--PLAN-OrionControllerRepos.md)

## 🎯 Objetivo
Eliminar injeções de repositories/services que não são usados pelos controllers Orion ou, quando fizer sentido, mover a lógica para Services que encapsulem o repository. Precisamos garantir que hooks (`beforeStore`, `beforeUpdate`, `sync`) continuem íntegros e que a documentação reflita a decisão arquitetural.

## 📚 Contexto
Atualmente, há uma inconsistência no uso de repositories e services injetados nos controllers Orion. Alguns são injetados mas não utilizados, enquanto outros são críticos. Esta análise visa limpar e padronizar essa arquitetura.

## 🔍 Inventário Inicial dos Controllers Orion

| Controller | Dependência injetada | Uso atual | Status | Ação preliminar |
| --- | --- | --- | --- | --- |
| `ServiceController` | `ServiceService` (que apenas delega ao repository) | Só usa `performSync`; nenhuma chamada direta ao service além dele | ⚠️ Ocioso | Decidir entre remover service ou mover a query/search para o service/repo |
| `UserController` | `UserService` | Usa `buildUserQuery`/`performSync`, porém service reconstrói query via `User::query()` ignorando repository | ⚠️ Parcial | Avaliar mover filtros para repository ou remover service e usar scopes diretos |
| `BusinessUnitController` | `BusinessUnitRepositoryInterface` + `BusinessUnitService` | Usado no `update` para `updateWithHours` | ✅ Necessário | Manter (depende do service para regras de hours) |
| `ServiceCategoryController` | `ServiceCategoryRepositoryInterface` + `ServiceCategoryService` | CRUD via repository (store/update) e manipulação de traduções | ✅ Necessário | Manter como referência de pattern |
| `SaleController` | `SaleRepositoryInterface` | Não usa repository diretamente (apenas sync) | ⚠️ Ocioso | Verificar se endpoints especiais precisariam do repo; caso não, remover injeção |
| `TransactionController` | `TransactionRepositoryInterface` | Sem uso direto além do sync trait | ⚠️ Ocioso | Igual ao anterior |
| `MembershipController` | `MembershipRepositoryInterface` | Apenas sync; nenhum método extra | ⚠️ Ocioso | Checar se há hooks previstos; remover se não houver |
| `ApiKeyController` | (nenhum repository) | Hooks `beforeStore` trabalham só com modelo/traits | ✅ Ok | Mantém modelo direto com hooks |
| `RoleController` | `RoleRepositoryInterface` | Usa repository em `sync` e filtros específicos de admin-saas | ✅ Necessário | Mantém e documenta uso real |
| `BusinessController` | `BusinessService` | Service manipula merges de colors/images e resolve find/update | ✅ Necessário | Manter; service encapsula lógica do tenant raiz |

> ℹ️ Lista completa dos controllers `extends ResourceController` obtida via `grep`. Outros itens (ex.: `RoleController`, `PatientController`, `BusinessController`) ainda serão categorizados na próxima rodada.

## ✅ Progresso até agora
1. Plano criado em `docs/80--analyses-wip/AI-SASUKE--PLAN-OrionControllerRepos.md` com checklist oficial.
2. Controllers principais revisados manualmente para confirmar uso real das dependências.
3. Inventário inicial acima estabelece base para decisões (`ServiceController`/`UserController` serão os primeiros alvos de refatoração).

## 🔜 Próximos Passos
1. **Completar inventário**: terminar classificação dos demais controllers Orion usando o grep capturado.
2. **Decidir padrão para Service/User**: definir se removemos o service ou movemos lógicas (incluindo `buildFetchQueryBase`) para o repository/service.
3. **Implementar ajustes piloto** nos dois controllers prioritários.
4. **Atualizar docs** (`O_QUE_FALTA`, task) e rodar `php artisan test` para validar.

## 🚨 Riscos & Observações
- Remover injeções sem revisar hooks pode quebrar filtros multi-tenant (especialmente se algum controller sobrescreve `beforeStore`/`beforeUpdate`).
- Services que hoje só encaminham chamadas podem futuramente agregar validações; registrar decisão em `O_QUE_FALTA` para orientar o time.

## 🧾 Referências
- `app/Http/Controllers/Api/*Controller.php`
- `app/Http/Controllers/Concerns/SyncableController.php`
- `docs/80--analyses-wip/AI-SASUKE--PLAN-OrionControllerRepos.md`



## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

