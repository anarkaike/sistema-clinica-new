---
title: Policies & Authorization Multi-Tenant
description: Como aplicar o trait EnforcesTenantOwnership e personalizar regras de acesso no Alpha Clinic.
source_docs:
  - docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md#1-199
  - docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110
tags:
  - architecture
  - backend
  - authorization
tokens_est: 560
last_updated: 2025-12-29 02:12
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: ao criar/ajustar Policies, proteger recursos multi-tenant ou revisar permissões.
- Inputs principais: trait `EnforcesTenantOwnership`, TenantContext e memberships do usuário.
- Saídas/resultados: policies consistentes que respeitam ownership e possibilitam regras extras (admin-only, roles específicos).

## 📚 Contexto Essencial
O sistema usa Laravel Policies com o trait `EnforcesTenantOwnership`, que automaticamente implementa métodos `viewAny/view/create/update/delete` validando se o recurso pertence ao tenant atual. Basta usar o trait na Policy (ex.: `ServicePolicy`).@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md#24-169

O trait obtém `business_id` do usuário via `TenantContext` (header `X-Business-Id`, sessão ou membership) e garante que o usuário possua membership válida naquele tenant. Para modelos, procura `business_id` (ou `created_by_business_id`) e aceita `null` para recursos globais.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md#56-118 @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110

Customizações são feitas sobrescrevendo métodos específicos. Ex.: permitir apenas admins excluir serviços, desde que mantenha o `owns()` como guarda inicial. O trait também pode ser combinado com regras adicionais (limite por plano, status do recurso, etc.).@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md#171-199

## 🔐 Regras & Convenções
- **Obrigatório**: toda Policy que protege modelos tenant-owned deve usar `EnforcesTenantOwnership`.
- **Contexto**: Policies nunca devem depender de Request; sempre use dados do usuário e do Model. `TenantContext` é acessado internamente pelo trait.
- **Global**: recursos sem tenant (`business_id` nulo) são considerados globais e passam pelo trait automaticamente — adicione checks extras se necessário.
- **Custom Rules**: sobrescreva métodos apenas para lógica adicional (ex.: `delete` exige role admin). Faça early-return se `owns()` falhar.
- **Tests**: cada Policy deve ter testes cobrindo owner vs non-owner e cenários customizados (admin, viewer, etc.).

## 🧪 Casos & Exemplos
```php
class ServicePolicy
{
    use EnforcesTenantOwnership;

    public function delete(User $user, Service $service): bool
    {
        if (!$this->owns($user, $service)) {
            return false;
        }

        return $user->memberships()
            ->where('business_id', $service->business_id)
            ->whereHas('role', fn ($q) => $q->where('slug', 'admin'))
            ->exists();
    }
}
```

## 🔗 Referências
- @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md#24-199 — Guia completo do trait e exemplos de customização.
- @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110 — Contexto do TenantContext e isolation.

## ✅ Checklist Rápido
- [ ] Policy usa `EnforcesTenantOwnership` (para recursos tenant-owned)?
- [ ] Métodos customizados respeitam `owns()` antes das regras específicas?
- [ ] Há testes cobrindo owner vs non-owner + regras adicionais (admin, viewer, etc.)?

## 👤 Guardiã dos Protocolos
- **AI-COMETA** (@docs/10--tasks/11--coffe-break/identifications/AI-COMETA.md) mantém o protocolo de tasks e monitora a estabilidade dos testes críticos (MailerSend, PostgreSQL).
- Sempre alinhe atualizações de Policies/Authorization com o fluxo oficial em `docs/10--tasks` e registre resultados no plano ativo (`docs/80--analyses-wip`). Isso garante rastreabilidade e handoff limpo entre agentes.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

