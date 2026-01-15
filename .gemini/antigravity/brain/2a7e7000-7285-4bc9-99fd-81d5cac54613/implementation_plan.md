# Plano de Correção: 100% de Aprovação nos Testes E2E

## 📊 Status Atual
- ✅ **212 passed** (91%)
- ❌ **16 failed** (7%) - TODOS em `users-page.spec.ts`
- ⏭️ **5 skipped** (2%)

## 🎯 Objetivo
Alcançar **233/233 testes passando** (100% verdinho)

## 🔍 Causa Raiz Identificada
**Strict Mode Violation**: Seletores genéricos encontram múltiplos elementos (ex: 19 paginações na mesma página).

### Exemplo do Erro
```
Error: strict mode violation: locator('[data-cy="pagination-bar"], .ant-pagination, [class*="pagination"]') resolved to 19 elements
```

## 📝 Testes Falhando (16 total)

### Grupo 1: Paginação (5 falhas)
- Linha 218: "Inicia na primeira página por padrão"
- Linha 234: "Navega para próxima página usando seta simples"
- Linha 246: "Altera quantidade de itens por página"
- Linha 293: Modal de criação (paginação no background)
- Linha 301: Modal de edição (paginação no background)

### Grupo 2: Listagem e Ações (4 falhas)
- Linha 203: "Cada item da lista possui botões de editar e excluir"
- Linha 317: "Exibe popover de confirmação ao clicar em excluir"
- Linha 341: "Mantém funcionalidade em viewport mobile"
- Linha 350: "Mantém funcionalidade em viewport desktop"

## ✅ Estratégia de Correção

### 1. Adicionar `.first()` aos Seletores Ambíguos
```typescript
// ❌ ANTES (ambíguo)
const pagination = page.locator('.ant-pagination');

// ✅ DEPOIS (específico)
const pagination = page.locator('.ant-pagination').first();
```

### 2. Filtrar por Contexto
```typescript
// ✅ Paginação dentro do container de usuários
const usersList = page.locator('[data-cy="users-list"]');
const pagination = usersList.locator('.ant-pagination');
```

## 🚀 Ordem de Execução

1. **Fase 1**: Corrigir seletores de paginação (5 testes)
2. **Fase 2**: Corrigir seletores de listagem (4 testes)
3. **Fase 3**: Corrigir testes responsivos (2 testes)
4. **Fase 4**: Identificar e corrigir os 5 testes restantes
5. **Fase 5**: Habilitar os 5 testes skipped (se aplicável)

## 🎯 Meta Final
```
✅ 233 passed (100%)
❌ 0 failed
⏭️ 0 skipped
```
