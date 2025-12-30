---
title: Camadas de Arquitetura (Domain → Application → Infra)
description: Explica como o sistema organiza responsabilidades em três camadas e como isso direciona decisões de código.
source_docs:
  - docs/40--tech-manual/20--project-architecture-patterns/README.md#24-73
  - README.md#25-70
tags:
  - architecture
  - backend
  - layering
tokens_est: 560
last_updated: 2025-12-29 01:48
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: decidir onde posicionar lógica, preparar refactors ou explicar arquitetura para novos devs.
- Inputs principais: filosofia MVC estendida no Tech Manual + visão macro do README.
- Saídas/resultados: classes posicionadas corretamente, controllers magros, services claros e infraestrutura desacoplada.

## 📚 Contexto Essencial
O projeto segue MVC com camadas extras para manter coesão: **Domain (Models + Value Objects + regras invariantes)**, **Application (Services, Jobs, Policies, Requests)** e **Infrastructure (adapters externos, storage, providers)**. O Tech Manual explicita que controllers devem permanecer magros e delegar ao Service Layer, enquanto Models mantêm escopos e relacionamentos ricos.@docs/40--tech-manual/20--project-architecture-patterns/README.md#24-66

A visão macro reforça que o Alpha Clinic é referência de arquitetura Laravel moderna, demonstrando como desacoplar regras de negócio da UI Inertia/Vue e permitir evolução multi-tenant sem comprometer isolamento lógico.@README.md#25-70

Cada feature deve responder: 
1. **Domain**: quais entidades/aggregates são afetados? 
2. **Application**: qual orquestração (Service, Job, Event) garante regras de negócio? 
3. **Infra**: que integrações ou recursos (queues, storage, API externa) precisam de adaptação?

Esse raciocínio evita “gordura” em controllers, reduz side-effects em models e deixa integrações observáveis. Ao acrescentar uma nova camada (ex.: Presenter/Resource), referencie este contexto e o manual.

## 🔐 Regras & Convenções
- Controllers apenas coordenam Request → Service → Resource; qualquer lógica condicional complexa pertence ao Service Layer.@docs/40--tech-manual/20--project-architecture-patterns/README.md#24-66
- Models devem incluir Traits de multi-tenancy (`TenantOwned`) e escopos de negócio, nunca chamadas diretas a serviços externos.
- Eventos, Jobs e Policies residem na camada Application; se acessarem integrações, use adapters/clients em `Infrastructure`.
- Novos módulos precisam de README interno explicando como interagem com as três camadas.

## 🧪 Casos & Exemplos
```text
Fluxo de cadastro de clínica:
1. Controller recebe Request validada.
2. Service `BusinessRegistrationService` cria usuário, business e configurações. (Application)
3. Model `Business` aplica TenantOwned e escopos. (Domain)
4. Service chama adapter de e-mail/Storage via Infrastructure.
5. Resource retorna payload limpo para Vue/Inertia.
```

## 🔗 Referências
- @docs/40--tech-manual/20--project-architecture-patterns/README.md#24-66 — Filosofia MVC estendida com Services.
- @README.md#25-70 — Visão e propósito como referência de arquitetura Laravel moderna.

## ✅ Checklist Rápido
- [ ] Controller está sem regras complexas (delegando ao Service)?
- [ ] Service opera sobre Models/Value Objects e evita chamadas diretas de UI?
- [ ] Integrações externas estão encapsuladas em adapters/Infrastructure?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

