---
title: Regra · Atualizar Business
subtitle: business-patterns/businesses
description: Atualização de um Business com merge profundo de campos JSON (colors/images).
author: Domain Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Business Patterns](../README.md) > [Businesses](README.md) > Atualizar

# ✏️ Regra: Atualizar Business

**Atualiza os dados de um tenant, preservando estruturas JSON existentes via merge profundo (ex.: `colors`, `images`).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Domain Chapter

---

## 📋 Definição

| Atributo | Valor |
| :--- | :--- |
| **Endpoint** | `PATCH/PUT /api/v1/businesses/{business}` (Orion) |
| **Controller** | `App\Http\Controllers\Api\BusinessController@update` |
| **Service** | `App\Services\BusinessService::updateWithMerge()` |
| **Validação** | `App\Http\Requests\BusinessRequest` |

## ✅ Cenários (Gherkin)

```gherkin
Cenário: Atualizar parcialmente o tema (colors)
  Dado um Business com colors = { primary, secondary }
  Quando se envia colors = { primary: "#000" }
  Então primary é atualizado e secondary é preservado (merge profundo)

Cenário: Atualizar nome e domínio
  Dado um Business existente
  Quando name e domain são alterados
  Então os campos escalares são substituídos normalmente
```

## 🔒 Regras & Invariantes

1. **Merge profundo de JSON**: `BusinessService::mergeAssociativeArrays()` combina arrays associativos (como `colors`/`images`) sem descartar chaves não enviadas; listas são substituídas.
2. **Campos fillable**: `market_vertical_id`, `name`, `plan_id`, `domain`, `slug`, `colors`, `images` (+ autoria).
3. **Autorização**: via `BusinessPolicy`.
4. **Sem efeitos extra**: `BusinessObserver@updated` não executa lógica adicional.

## 💻 Implementação

```php
// BusinessService::updateWithMerge()
public function updateWithMerge(Business $business, array $data): Business
{
    foreach (['colors', 'images'] as $jsonField) {
        if (isset($data[$jsonField]) && is_array($data[$jsonField])) {
            $data[$jsonField] = $this->mergeAssociativeArrays(
                (array) ($business->{$jsonField} ?? []),
                $data[$jsonField]
            );
        }
    }
    $business->update($data);
    return $business;
}
```

> [!NOTE]
> A troca de `plan_id` por aqui **não** dispara automaticamente fluxo de cobrança/assinatura — ver [Bloqueio por Pagamento](business-block-by-payment.md) e a [Integração Mercado Pago](../../../50--integrations/mercadopago.md).

---

> 🔗 **Veja também**: [Criar](business-create.md) • [Remover](business-delete.md) • [Entidade Business](../../../40--entities/entities/business.entity.md)
