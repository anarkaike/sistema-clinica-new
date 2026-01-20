# Catalog Pattern: estado normalizado no frontend

**Por que suas telas ficam lentas e inconsistentes conforme a aplicação cresce?**

A resposta está em como você gerencia estado. E a maioria das aplicações faz isso de forma **fundamentalmente errada**.

## O problema que todo frontend enfrenta

Imagine esta situação comum:

```typescript
// Página de listagem
const patients = ref([...100 pacientes...]);

// Página de detalhes
const patient = ref({...dados do paciente 42...});

// Usuário edita o paciente 42
// ❌ Agora você tem dados duplicados e inconsistentes!
```

**O que acontece?**
- Edição na tela de detalhes não reflete na listagem
- Dados duplicados ocupam memória
- Bugs de sincronização aparecem do nada
- Performance degrada com o tempo

## A estratégia: normalização como no backend

A recomendação é clara: **trate o estado do frontend como um banco de dados**.

### Estrutura normalizada com Map
```typescript
interface CatalogState {
  // Dados normalizados (fonte única da verdade)
  entities: Map<string, Patient>;
  
  // Índices para queries rápidas
  indexes: {
    byStatus: Map<string, Set<string>>;
    byDoctor: Map<string, Set<string>>;
  };
  
  // Metadados de paginação/filtros
  views: Map<string, {
    ids: string[];
    total: number;
    page: number;
  }>;
}
```

### Como funciona na prática

**1. Adicionar dados**
```typescript
function addPatients(patients: Patient[]) {
  patients.forEach(p => {
    // Entidade única
    catalog.entities.set(p.id, p);
    
    // Atualiza índices
    const statusSet = catalog.indexes.byStatus.get(p.status) || new Set();
    statusSet.add(p.id);
    catalog.indexes.byStatus.set(p.status, statusSet);
  });
}
```

**2. Buscar dados (instantâneo)**
```typescript
// Por ID (O(1))
const patient = catalog.entities.get('42');

// Por filtro (O(1) no índice)
const activeIds = catalog.indexes.byStatus.get('active');
const activePatients = [...activeIds].map(id => catalog.entities.get(id));
```

**3. Atualizar dados (propagação automática)**
```typescript
function updatePatient(id: string, changes: Partial<Patient>) {
  const patient = catalog.entities.get(id);
  const updated = { ...patient, ...changes };
  
  catalog.entities.set(id, updated);
  
  // ✅ TODAS as telas que usam esse paciente são atualizadas!
  // Porque todas consultam a mesma fonte: catalog.entities
}
```

## Os benefícios que transformam a aplicação

### ⚡ Performance brutal
- Busca por ID: **O(1)** (Map lookup)
- Busca por filtro: **O(1)** no índice + O(n) no map (n = resultados, não total)
- Navegação entre telas: **instantânea** (dados já estão em memória)

### 🎯 Consistência garantida
```typescript
// Usuário edita paciente na tela de detalhes
updatePatient('42', { status: 'inactive' });

// ✅ Listagem atualiza automaticamente
// ✅ Cards de resumo atualizam automaticamente
// ✅ Gráficos atualizam automaticamente
// Porque TODOS consultam catalog.entities.get('42')
```

### 💾 Offline-First natural
```typescript
// Persiste o catálogo inteiro
localStorage.setItem('catalog', JSON.stringify([...catalog.entities]));

// Restaura ao carregar
const stored = JSON.parse(localStorage.getItem('catalog'));
catalog.entities = new Map(stored);
```

### 🔄 Integração com Sync Delta
```typescript
function applyDelta(delta: SyncDelta) {
  // Atualiza o catálogo
  delta.patients.updated.forEach(p => catalog.entities.set(p.id, p));
  
  // ✅ Todas as telas refletem as mudanças instantaneamente
}
```

## Armadilhas a evitar

❌ **Arrays de objetos duplicados**
```typescript
// NUNCA:
const listPatients = ref([...]);
const detailPatient = ref({...});
// Dados duplicados = bugs garantidos
```

✅ **Catálogo normalizado + views**
```typescript
// SEMPRE:
const catalog = reactive({
  entities: new Map(),
  views: {
    list: computed(() => [...catalog.entities.values()]),
    detail: (id) => catalog.entities.get(id)
  }
});
```

❌ **Mutações diretas**
```typescript
// NUNCA:
patient.value.name = 'Novo nome'; // Quebra reatividade
```

✅ **Atualizações imutáveis**
```typescript
// SEMPRE:
catalog.entities.set(id, { ...patient, name: 'Novo nome' });
```

## A pergunta que define aplicações escaláveis

**Quantos bugs de "dados desatualizados" você já enfrentou?**  
**Quanto tempo você gasta sincronizando estado entre componentes?**

O Catalog Pattern não é sobre seguir modismos. É sobre **eliminar uma classe inteira de bugs**.

---

**Como você gerencia estado em aplicações grandes?** Já enfrentou problemas de dados duplicados? Qual sua estratégia? Compartilhe nos comentários. 👇

#vuejs #react #frontend #statemanagement #pinia #redux #arquitetura #performance #webdev #javascript #typescript #techlead

---

## Prompt de imagem (Nano Banana)
Ilustração de um "catálogo" digital organizado em cartões conectados por linhas, estilo moderno e limpo, cores suaves (azul e roxo), sensação de ordem e eficiência.
