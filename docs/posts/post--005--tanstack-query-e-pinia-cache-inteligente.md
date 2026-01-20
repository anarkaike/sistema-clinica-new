# TanStack Query + Pinia: cache inteligente

**Qual a diferença entre uma aplicação que parece lenta e uma que parece mágica?**

Não é a velocidade do servidor. Não é a qualidade do código backend. É a **percepção de latência** do usuário.

E a forma mais eficaz de eliminar essa percepção é através de **cache inteligente**.

## O problema que frustra usuários

Cenário comum:
1. Usuário abre listagem de pacientes → **2 segundos de loading**
2. Clica em um paciente → **2 segundos de loading**
3. Volta para a listagem → **2 segundos de loading NOVAMENTE**

**Por quê?** Porque a aplicação não lembra de nada.

Agora imagine:
1. Usuário abre listagem → 2 segundos (primeira vez, inevitável)
2. Clica em um paciente → **instantâneo** (dados já estão em cache)
3. Volta para a listagem → **instantâneo** (cache ainda válido)

**Isso é UX profissional.**

## A estratégia: TanStack Query + Catalog Store

A recomendação é combinar duas ferramentas poderosas:

### 1. TanStack Query: gerenciamento de cache e requisições
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['patients', filters],
  queryFn: () => api.patients.list(filters),
  staleTime: 5 * 60 * 1000, // 5 minutos
  gcTime: 10 * 60 * 1000, // 10 minutos
  placeholderData: () => {
    // ✨ Dados instantâneos do catálogo enquanto busca no servidor
    return catalogStore.getPatientsByFilter(filters);
  }
});
```

**O que acontece aqui?**
- Primeira carga: busca no servidor (inevitável)
- Cargas seguintes: retorna cache se ainda válido
- Enquanto revalida: mostra dados do catálogo (instantâneo)
- Deduplicação: múltiplos componentes usando mesma query = 1 request

### 2. Catalog Store: persistência e normalização
```typescript
const catalogStore = defineStore('catalog', () => {
  const entities = reactive(new Map<string, Patient>());
  
  // Integração com TanStack Query
  function syncFromQuery(data: Patient[]) {
    data.forEach(p => entities.set(p.id, p));
  }
  
  // Placeholder data para queries
  function getPatientsByFilter(filters: Filters): Patient[] {
    return [...entities.values()].filter(matchesFilters(filters));
  }
  
  return { entities, syncFromQuery, getPatientsByFilter };
});
```

### 3. Integração perfeita
```typescript
const { data } = useQuery({
  queryKey: ['patients'],
  queryFn: async () => {
    const response = await api.patients.list();
    
    // ✅ Atualiza o catálogo automaticamente
    catalogStore.syncFromQuery(response.data);
    
    return response.data;
  },
  placeholderData: () => catalogStore.getAllPatients()
});
```

## Os benefícios que transformam a experiência

### ⚡ Latência percebida = zero
```typescript
// Usuário clica em "Detalhes"
const { data: patient } = useQuery({
  queryKey: ['patient', id],
  queryFn: () => api.patients.get(id),
  placeholderData: () => catalogStore.entities.get(id)
  // ✨ Tela renderiza INSTANTANEAMENTE com dados do catálogo
  // Enquanto revalida no background
});
```

### 🔄 Deduplicação automática
```typescript
// 5 componentes usam a mesma query
const query1 = useQuery({ queryKey: ['patients'] });
const query2 = useQuery({ queryKey: ['patients'] });
const query3 = useQuery({ queryKey: ['patients'] });

// ✅ TanStack Query faz apenas 1 request
// ✅ Todos os componentes recebem os mesmos dados
```

### 📡 Revalidação inteligente
```typescript
const queryClient = useQueryClient();

// Após criar/editar/deletar
await api.patients.create(data);

// Invalida cache (próxima query busca dados frescos)
queryClient.invalidateQueries({ queryKey: ['patients'] });
```

### 💾 Offline-First natural
```typescript
// Persiste queries no localStorage
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      persister: createSyncStoragePersister({
        storage: window.localStorage
      })
    }
  }
});

// ✅ Aplicação funciona offline com dados em cache
```

## Armadilhas a evitar

❌ **Cache sem expiração**
```typescript
// NUNCA:
staleTime: Infinity // Dados nunca revalidam
```

✅ **Cache com estratégia clara**
```typescript
// SEMPRE:
staleTime: 5 * 60 * 1000, // Dados "frescos" por 5min
gcTime: 10 * 60 * 1000, // Mantém em memória por 10min
```

❌ **Invalidação manual em todo lugar**
```typescript
// NUNCA:
await api.patients.create(data);
await api.patients.list(); // Busca novamente manualmente
```

✅ **Invalidação automática**
```typescript
// SEMPRE:
await api.patients.create(data);
queryClient.invalidateQueries({ queryKey: ['patients'] });
// Próximo useQuery busca automaticamente
```

❌ **Ignorar placeholder data**
```typescript
// NUNCA:
const { data, isLoading } = useQuery({ ... });
if (isLoading) return <Spinner />; // Tela branca enquanto carrega
```

✅ **Placeholder data para UX instantânea**
```typescript
// SEMPRE:
const { data, isLoading } = useQuery({
  placeholderData: () => catalogStore.getData()
});
// Renderiza dados imediatamente, atualiza quando server responde
```

## A pergunta que define produtos premium

**Sua aplicação parece rápida ou É rápida?**

Usuários não medem latência com ferramentas. Eles medem com **frustração**.

- Spinner de 200ms? **Frustrante.**
- Dados instantâneos enquanto revalida? **Mágico.**

Cache inteligente não é otimização prematura. É **respeito pelo tempo do usuário**.

---

**Como você gerencia cache no frontend?** Já usou TanStack Query ou React Query? Qual sua estratégia para reduzir latência percebida? Compartilhe nos comentários. 👇

#tanstackquery #reactquery #vuejs #react #frontend #performance #cache #ux #webdev #javascript #typescript #statemanagement #techlead

---

## Prompt de imagem (Nano Banana)
Gráfico minimalista mostrando dados fluindo de um cache (representado por um cilindro brilhante) para múltiplas telas de interface, estilo tech clean, tons verdes e azuis, sensação de velocidade e eficiência.
