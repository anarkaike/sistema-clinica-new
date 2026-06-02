---
title: Regra · Remover Business
subtitle: business-patterns/businesses
description: Remoção (soft delete) do tenant raiz e suas implicações em cascata.
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Businesses](README.md) > Remover

# 🗑️ Regra: Remover Business

**Remove um tenant via soft delete, preservando o registro para auditoria e sincronização. Operação de alto impacto — afeta toda a hierarquia.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Endpoint** | `DELETE /api/v1/businesses/{business}` (Orion) |
| **Mecanismo** | Soft delete (`deleted_at`) — `Business` usa `SoftDeletes` |
| **Observer** | `BusinessObserver@deleted` |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Remover um Business
  Dado um Business existente
  Quando ele é removido
  Então deleted_at é preenchido (registro mantido)
  E o Business deixa de aparecer em consultas padrão

Cenário: Reativação
  Dado um Business com soft delete
  Quando ele é restaurado
  Então volta a ficar disponível
```

## 🔒 Regras & Invariantes

1. **Soft delete**: nunca apaga fisicamente; mantém histórico e suporta sincronização (tombstone — ver [Soft Deletes](../../database-patterns/soft-deletes.md)).
2. **Cascata**: a remoção do tenant raiz implica tratar `BusinessUnit`, `Membership` e dados operacionais. O `BusinessObserver@deleted` **não** executa cascata explícita — isso é tratado por FKs/regra manual.
3. **Autorização**: via `BusinessPolicy` (operação restrita; tipicamente owner/admin).

## 💻 Implementação

`BusinessObserver@deleted` não possui lógica adicional atualmente:

```php
public function deleted(Business $business): void
{
    // Soft delete das unidades é tratado via cascade ou manualmente
}
```

> [!WARNING]
> **Atenção/limitação**: como o tenant raiz concentra toda a hierarquia, **a estratégia de cascata para soft delete não está explícita no domínio**. Antes de habilitar remoção em produção, defina o comportamento para unidades, memberships, agendamentos e dados financeiros (cascata vs. retenção), evitando "dados órfãos" ou exposição cruzada entre tenants.

---

> 🔗 **Veja também**: [Criar](business-create.md) • [Atualizar](business-update.md) • [Soft Deletes](../../database-patterns/soft-deletes.md)
