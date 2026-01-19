# Logger Wrapper - Sistema de Logging Centralizado

## 📋 Visão Geral

Sistema centralizado de logging que encapsula todos os métodos `console.*` em um único lugar, permitindo controle condicional baseado no ambiente (DEV/PROD) e facilitando futura migração para sistemas robustos como Sentry ou LogRocket.

## 🎯 Benefícios

1. **Logs apenas em desenvolvimento** - Evita poluir console em produção
2. **Controle centralizado** - Um único ponto para gerenciar todos os logs
3. **Type-safe** - Totalmente tipado com TypeScript
4. **Fácil migração** - Preparado para integração com Sentry/LogRocket
5. **Performance** - Zero overhead em produção (logs não executam)

## 📦 Instalação

Os arquivos já foram criados em:
- `resources/js/utils/logger.ts` - Implementação principal
- `resources/js/utils/logger.types.ts` - Tipos TypeScript

## 🚀 Uso Básico

```typescript
import { logger } from '@/utils/logger'

// Log simples (apenas em DEV)
logger.log('Usuário logado:', user)

// Erro
logger.error('Falha ao carregar dados:', error)

// Informação
logger.info('Dados carregados com sucesso')

// Aviso
logger.warn('API lenta, considere otimizar')

// Debug detalhado
logger.debug('Estado do componente:', state)
```

## 🎨 Uso Avançado

### Com Contexto

```typescript
// Criar logger com contexto
const userLogger = logger.withContext('UserModule')

userLogger.log('Iniciando login')  // [UserModule] Iniciando login
userLogger.error('Falha no login') // [UserModule] Falha no login
```

### Tabelas

```typescript
const users = [
  { id: 1, name: 'João', email: 'joao@example.com' },
  { id: 2, name: 'Maria', email: 'maria@example.com' }
]

logger.table(users)
logger.table(users, ['name', 'email']) // Apenas colunas específicas
```

### Grupos

```typescript
logger.group('Carregamento de Dados')
logger.log('Iniciando requisição...')
logger.log('Dados recebidos:', data)
logger.log('Processamento concluído')
logger.groupEnd()
```

### Performance

```typescript
logger.time('carregamento-usuarios')
await loadUsers()
logger.timeEnd('carregamento-usuarios') // carregamento-usuarios: 234ms
```

### Trace

```typescript
function deepFunction() {
  logger.trace('Rastreando chamada')
}
```

## 🔄 Migração de console.log para logger

### ❌ Antes

```typescript
console.log('Usuário logado:', user)
console.error('Erro ao salvar:', error)
console.info('Dados carregados')
console.warn('Aviso importante')
```

### ✅ Depois

```typescript
import { logger } from '@/utils/logger'

logger.log('Usuário logado:', user)
logger.error('Erro ao salvar:', error)
logger.info('Dados carregados')
logger.warn('Aviso importante')
```

## 📝 Exemplos Práticos

### Em Componentes Vue

```vue
<script setup lang="ts">
import { logger } from '@/utils/logger'
import { onMounted } from 'vue'

const componentLogger = logger.withContext('UserProfile')

onMounted(() => {
  componentLogger.log('Componente montado')
  loadUserData()
})

async function loadUserData() {
  componentLogger.time('load-user')
  try {
    const data = await api.getUser()
    componentLogger.info('Dados carregados:', data)
  } catch (error) {
    componentLogger.error('Falha ao carregar:', error)
  } finally {
    componentLogger.timeEnd('load-user')
  }
}
</script>
```

### Em Stores Pinia

```typescript
import { defineStore } from 'pinia'
import { logger } from '@/utils/logger'

const storeLogger = logger.withContext('UserStore')

export const useUserStore = defineStore('user', () => {
  const users = ref([])

  async function fetchUsers() {
    storeLogger.log('Buscando usuários...')
    
    try {
      users.value = await api.getUsers()
      storeLogger.info(`${users.value.length} usuários carregados`)
    } catch (error) {
      storeLogger.error('Erro ao buscar usuários:', error)
      throw error
    }
  }

  return { users, fetchUsers }
})
```

### Em Composables

```typescript
import { logger } from '@/utils/logger'

export function useUserFilters() {
  const filtersLogger = logger.withContext('useUserFilters')
  
  const applyFilters = (filters: Filters) => {
    filtersLogger.debug('Aplicando filtros:', filters)
    // lógica...
  }

  return { applyFilters }
}
```

## 🔮 Futuro: Integração com Sentry

```typescript
// Descomente quando configurar Sentry
class Logger {
  error(...args: any[]): void {
    if (isDev) {
      console.error(...args)
    }
    
    // Em produção, envia para Sentry
    if (import.meta.env.PROD && window.Sentry) {
      Sentry.captureException(args[0], {
        extra: { additionalData: args.slice(1) }
      })
    }
  }
}
```

## ⚙️ Configuração

O logger detecta automaticamente o ambiente via `import.meta.env.DEV`:

- **Desenvolvimento** (`npm run dev`): Todos os logs aparecem
- **Produção** (`npm run build`): Logs são silenciados

## 🧪 Testes

```typescript
import { logger } from '@/utils/logger'
import { vi, describe, it, expect } from 'vitest'

describe('Logger', () => {
  it('deve logar apenas em desenvolvimento', () => {
    const spy = vi.spyOn(console, 'log')
    
    logger.log('teste')
    
    if (import.meta.env.DEV) {
      expect(spy).toHaveBeenCalledWith('teste')
    } else {
      expect(spy).not.toHaveBeenCalled()
    }
  })
})
```

## 📚 Referências

- **Arquivo Principal**: `resources/js/utils/logger.ts`
- **Tipos**: `resources/js/utils/logger.types.ts`
- **Documentação MDN**: [Console API](https://developer.mozilla.org/en-US/docs/Web/API/Console)

## ✅ Checklist de Migração

- [ ] Substituir `console.log` por `logger.log`
- [ ] Substituir `console.error` por `logger.error`
- [ ] Substituir `console.info` por `logger.info`
- [ ] Substituir `console.warn` por `logger.warn`
- [ ] Substituir `console.debug` por `logger.debug`
- [ ] Adicionar contexto onde apropriado (`logger.withContext()`)
- [ ] Testar em DEV e PROD
- [ ] Remover imports desnecessários de `console`

---

**Criado em**: 2026-01-18  
**Autor**: AI-GEMINI  
**Status**: ✅ Pronto para uso
