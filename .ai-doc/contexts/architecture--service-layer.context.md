---
title: Service Layer do Backend
description: Guia para criar e evoluir Services que encapsulam regras de negócio, integrações e transações.
source_docs:
  - docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md#1-200
tags:
  - architecture
  - backend
  - services
tokens_est: 580
last_updated: 2025-12-29 01:52
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: ao decidir se uma lógica deve sair do controller/model ou quando precisamos de orquestração transacional/integrações.
- Inputs principais: critérios “Quando criar Service”, exemplos reais (BusinessService, SaleService, BusinessRegistrationService).
- Saídas/resultados: classes em `App\Services` coesas, reusáveis e fáceis de testar.

## 📚 Contexto Essencial
Services encapsulam lógica de negócio complexa para evitar controllers gordos e promover reuso. Eles orquestram Models, Repositories e outros Services, mantendo consistência transacional e integrando com APIs externas quando necessário.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md#24-70

Devemos criar um Service quando:
1. A lógica toca múltiplos Models ou envolve integrações.
2. Precisamos de transação (`DB::transaction`) com rollback seguro.
3. Há processamento assíncrono/Jobs ou validações de negócio extensas.
4. Integrações externas precisam ser encapsuladas (pagamentos, Evolution API).@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md#32-70

Há exceção aceita chamada **Reporting Service**, em que usamos Query Builder direto para métricas (ex.: `PatientService::getPatientsMetrics`). É permitido porque relatórios exigem agregações que seriam ineficientes em Eloquent puro, mas deve-se isolar cuidadosamente para não misturar camadas.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md#49-70

## 🔐 Regras & Convenções
- Services ficam sempre em `app/Services`, com nomes claros (`BusinessRegistrationService`, `SaleService`).
- Controllers apenas instanciam/injetam Services e delegam; nada de lógica complexa no controller.
- Services podem depender de Repositories para persistência e devem manter transações explícitas quando alteram múltiplas entidades.
- Quando necessário, exponha métodos idempotentes e cubra com testes unitários focando em regras de negócio.
- Reporting Services devem ser documentados explicitamente e revisar performance (EXPLAIN) antes de ir para produção.

## 🧪 Casos & Exemplos
```php
// app/Services/BusinessRegistrationService.php
public function register(array $data): Business
{
    return DB::transaction(function () use ($data) {
        $business = Business::create($data);
        $user = User::create([...]);
        Membership::create([...]);
        return $business;
    });
}

// app/Services/BusinessService.php (merge de arrays)
public function updateWithMerge(Business $business, array $data): Business
{
    $data['colors'] = $this->mergeAssociativeArrays($business->colors ?? [], $data['colors'] ?? []);
    $this->repository->update($business->business_id, $data);
    return $business->fresh();
}
```

## 🔗 Referências
- @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md#1-200 — Critérios, exemplos e boas práticas completas.

## ✅ Checklist Rápido
- [ ] A lógica envolve múltiplos Models/integrações ou transações?
- [ ] Existe teste unitário/feature cobrindo o Service?
- [ ] Reporting Services foram documentados e têm queries otimizadas?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

