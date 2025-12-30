---
title: Repositories no Backend
description: Como e quando usar Repositories para abstrair acesso a dados e manter controllers/services limpos.
source_docs:
  - docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md#1-200
tags:
  - architecture
  - backend
  - repositories
tokens_est: 570
last_updated: 2025-12-29 01:56
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: queries complexas, necessidade de mocking em testes ou centralização de acesso a dados.
- Inputs principais: contratos em `App\Repositories\Contracts\*`, implementações concretas e ServiceProvider.
- Saídas/resultados: controllers/services desacoplados do Eloquent bruto e testes unitários mais simples.

## 📚 Contexto Essencial
Repositories encapsulam queries Eloquent, servindo como coleção em memória de objetos de domínio. São ideais para abstrair filtros dinâmicos, joins e permitir mocking em testes. O Tech Manual descreve interfaces em `App\Repositories\Contracts` e implementações em `App\Repositories`, registradas no `AppServiceProvider` para injeção automática.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md#24-148

Usamos Repository quando:
1. Há queries complexas que não devem poluir controllers/services.
2. Queremos centralizar lógica de busca para evitar duplicação.
3. Precisamos mockar acesso a dados em testes (especialmente Services).
4. Planejamos trocar implementação (ex.: Eloquent → API externa) sem mexer em chamadas de alto nível.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md#32-47

Não criamos Repository para CRUD trivial ou relatórios analíticos (neste caso preferimos Reporting Services que podem usar Query Builder direto).@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md#41-47

## 🔐 Regras & Convenções
- Toda interface deve residir em `App\Repositories\Contracts\` e ser registrada no container com a implementação concreta correspondente.
- Controllers recebem interfaces via injeção de dependência; Services também podem depender de Repositories (nunca do Model direto para operações complexas).
- Métodos devem retornar objetos de domínio (Models) ou DTOs coerentes; evite retornar arrays mistos sem contrato explícito.
- Repositórios não contêm regras de negócio — apenas leitura/escrita; validações ficam em Form Requests/Services.

## 🧪 Casos & Exemplos
```php
// Contrato
interface UserRepositoryInterface {
    public function findByEmail(string $email): ?User;
}

// Implementação
class UserRepository implements UserRepositoryInterface {
    public function findByEmail(string $email): ?User {
        return User::query()->where('email', $email)->first();
    }
}

// Registro
$this->app->bind(
    UserRepositoryInterface::class,
    UserRepository::class
);

// Controller
class UserController {
    public function __construct(
        protected UserRepositoryInterface $repository
    ) {}
}
```

## 🔗 Referências
- @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md#1-200 — Guia completo de interfaces, implementação e registro.

## ✅ Checklist Rápido
- [ ] Existe contrato + implementação registrados no container?
- [ ] Controller/Service injeta a interface (não o Model)?
- [ ] Regras de negócio permanecem fora do Repository?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

