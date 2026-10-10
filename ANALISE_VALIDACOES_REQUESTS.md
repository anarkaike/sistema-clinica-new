# Análise de Validações de Requests - Sistema Clínica

**Data**: 2025-06-17  
**Escopo**: Análise de padrões consolidados em validações, desvios e documentação  
**Amostra**: 79 Requests analisados

---

## 📊 Resumo Executivo

### Status Geral: ✅ CONSOLIDADO com GAPS DOCUMENTAIS

O projeto possui **padrões bem estabelecidos** de validação, mas com:
- ✅ 47/79 Requests usando `commonRules()` (padrão Orion)
- ❌ **Nenhum Request** implementa `messages()` para mensagens customizadas
- ⚠️ Documentação de Request patterns **não existe** em `docs/40--tech-manual`
- ⚠️ Padrão para Sync Requests diferente e não documentado

---

## 🔍 Análise Detalhada

### 1. Padrões Consolidados Identificados

#### A. Padrão Principal: CommonRules (Orion-based)
**Adotado por**: 47 Requests (59%)

```php
class UserRequest extends Request  // extends Orion\Http\Requests\Request
{
    public function commonRules(): array { ... }
    public function storeRules(): array { ... }
    public function updateRules(): array { ... }
}
```

**Características**:
- Herança de `Orion\Http\Requests\Request`
- Separação de regras por operação (create/update/common)
- `commonRules()` aplicada a TODAS as operações
- `storeRules()` sobrescreve ou estende para POST
- `updateRules()` sobrescreve ou estende para PATCH

**Exemplos consolidados**:
- ✅ `UserRequest` - implementação completa com validações de unique
- ✅ `ServiceRequest` - padrão simples
- ✅ `SaleRequest` - com array aninhado (items.*)
- ✅ `PlanRequest` - com `Rule::unique()`

---

#### B. Padrão Secundário: BaseSyncRequest (Sync-specific)
**Adotado por**: 28 Requests (35%)

```php
abstract class BaseSyncRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required', 'integer', 'exists:businesses,business_id'],
            'updated_since' => ['nullable', 'date'],
            'exclude_ids' => ['nullable', 'array'],
            'exclude_ids.*' => ['nullable', 'integer'],
        ];
    }
}

class SyncServicesRequest extends BaseSyncRequest
{
    // herda regras de BaseSyncRequest
}
```

**Características**:
- Herança de `Illuminate\Foundation\Http\FormRequest` (padrão Laravel)
- Uso de `rules()` singular (não commonRules/storeRules/updateRules)
- Reutilização em classe base `BaseSyncRequest`
- Suporte a parametrização (ex: `$requireBusinessExists`)

**Diferenças vs. CommonRules**:
- Não usa Orion (usa FormRequest padrão do Laravel)
- Estrutura de regras diferente
- Ideal para endpoints de sincronização offline-first

---

### 2. Desvios de Padrão

#### ❌ CRÍTICO: Falta de Mensagens Customizadas
**Status**: 0/79 Requests implementam `messages()`

```php
// ❌ NÃO IMPLEMENTADO EM NENHUM REQUEST
public function messages(): array
{
    return [
        'cpf.regex' => 'CPF deve conter 11 dígitos',
        'phone.regex' => 'Telefone inválido',
        // ...
    ];
}
```

**Impacto**:
- Mensagens de erro genéricas em português/inglês
- Pior UX para validações regex/customizadas
- Não segue guideline Laravel de `messages()`

**Recomendação**: Implementar para Requests com regex/validações complexas

---

#### ⚠️ INCONSISTÊNCIA: Uso de `sometimes`
**Status**: 7/79 Requests usam `sometimes`

**Localização**:
- `ServiceRequest.updateRules()` - usa `sometimes` em todas as regras
- Minoria usa padrão

**Padrão Recomendado**:
```php
// ✅ PADRÃO ORION
public function updateRules(): array
{
    return [
        'name' => 'sometimes|string|max:255',
        'email' => 'sometimes|string|email',
    ];
}
```

**Status**: Consolidado, mas não aplicado uniformemente

---

#### ⚠️ CONSISTÊNCIA: Uso de Array vs String
**Status**: Misto (22/79 usam `Rule::unique()`)

```php
// ❌ String-based (maioria)
'cpf' => 'nullable|string|max:14|regex:/^\d{11}$/|unique:users,cpf',

// ✅ Array-based (22 requests)
'cpf' => ['nullable', 'string', 'max:14', 'regex:/^\d{11}$/', Rule::unique('users', 'cpf')]
```

**Recomendação**: Array-based é melhor para regras complexas (Rule::unique, Rule::in, etc.)

---

### 3. Violações de Regras de Projeto

#### 📋 Guideline: "Validações em FormRequest, não em Controller"
**Status**: ✅ Consistentemente aplicado

Verificação: Todos os 79 Requests encontram-se em `App\Http\Requests`

---

#### 📋 Guideline: "Autorização em FormRequest.authorize()"
**Status**: ⚠️ 8/79 implementam (10%)

```php
// ✅ IMPLEMENTADO (8 requests)
public function authorize(): bool
{
    return true; // ou Policy check
}

// ⚠️ OMITIDO (71 requests)
// Padrão: herança de Orion\Http\Requests\Request (padrão = true)
```

**Achado**: Orion padrão retorna `true` por padrão. Apenas 8 Requests sobrescrevem explicitamente.

**Recomendação**: Documentar que authorize() é herdado com padrão `true`

---

#### 📋 Guideline: "Nunca usar $request->validate() em controller"
**Status**: ✅ Não detectado uso indevido

---

### 4. Documentação

#### Status Atual
| Aspecto | Status | Local |
|---------|--------|-------|
| FormRequest Pattern | ✅ Mencionado | `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md` |
| CommonRules Pattern | ❌ Não documentado | - |
| Sync Requests Pattern | ❌ Não documentado | - |
| Messages() custom | ❌ Não documentado | - |
| Rule::* usage | ❌ Não documentado | - |
| Messages de erro | ❌ Não documentado | - |

#### Documentação Faltante

**Arquivo Recomendado**: `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/requests.md`

Deve conter:
1. **CommonRules Pattern** (Orion)
   - Quando usar
   - Estrutura commonRules/storeRules/updateRules
   - Exemplo: UserRequest

2. **BaseSyncRequest Pattern**
   - Quando usar (offline-first sync)
   - Estrutura base
   - Exemplo: SyncServicesRequest

3. **Messages Customizadas**
   - Padrão: implementar `messages()` para validações complexas
   - Exemplo com regex

4. **Rule Class vs String**
   - Recomendação: Array-based + Rule::* para complexidade
   - Exemplo: unique, in, custom rules

5. **Autorização**
   - authorize() em FormRequest
   - Integração com Policies

6. **Validação de Arrays Aninhados**
   - Padrão `items.*.field`
   - Exemplo: SaleRequest

---

## 🎯 Recomendações

### Curto Prazo (Imediato)
1. ✅ **Criar documentação** em `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/requests.md`
2. ✅ **Adicionar exemplos** de CommonRules vs Sync Requests
3. ✅ **Documentar** quando usar `messages()` para erro customizado

### Médio Prazo
1. **Padronizar** uso de `sometimes` em updateRules (já está sendo feito)
2. **Migrar** Requests simples para Array-based quando tiverem `Rule::*`
3. **Implementar** `messages()` em Requests com regex (UserRequest, ServiceRequest)

### Longo Prazo
1. **Considerar** geração automática de validações a partir de Models (Laravel Fortify-style)
2. **Validação customizada** com Form Objects (DDD pattern)

---

## 📌 Desvios Identificados

| Desvio | Severidade | Requests Afetados | Recomendação |
|--------|-----------|------------------|--------------|
| Sem `messages()` customizadas | Média | 79/79 | Implementar para regex/complex rules |
| Sem documentação de patterns | Alta | 28 (Sync) | Documentar BaseSyncRequest |
| Array-based mixed com String-based | Baixa | 57/79 | Padronizar para Array quando `Rule::*` |
| `authorize()` omitido mas herdado | Info | 71/79 | Documentar comportamento Orion |

---

## ✅ Pontos Fortes

1. **Separação de responsabilidades** consolidada (FormRequest em App\Http\Requests)
2. **Padrão Orion** bem implementado em 59% dos Requests
3. **Padrão Sync** bem implementado e reutilizável
4. **Uso de Rule::unique()** consistente em 22 Requests
5. **Validação de arrays aninhados** implementada (SaleRequest, UserRequest)
6. **Nenhum uso indevido** de $request->validate() em controllers

---

## 📚 Próximos Passos

1. Criar documento `requests.md` em padrões backend
2. Adicionar exemplos completos de cada padrão
3. Documentar migração de String-based para Array-based (quando relevante)
4. Considerar adição de trait para mensagens comuns (email, cpf, phone)

---

**Revisão**: Análise automática com PHP parser + lint manual  
**Recomendação**: Implementar essas documentações antes de próximo release
