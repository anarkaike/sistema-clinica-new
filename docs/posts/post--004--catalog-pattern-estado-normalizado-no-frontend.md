🗂️ CATALOG PATTERN: ESTADO NORMALIZADO NO FRONTEND

Por que suas telas ficam lentas e inconsistentes conforme a aplicação cresce?

A resposta está em como você gerencia estado. E a maioria das aplicações faz isso de forma **fundamentalmente errada**.

O PROBLEMA QUE TODO FRONTEND ENFRENTA 🕸️

Imagine esta situação comum:
1. Página de listagem tem dados dos pacientes.
2. Página de detalhes tem dados do paciente 42.
3. Usuário edita o paciente 42 nos detalhes.
❌ **Resultado**: Dados duplicados e inconsistentes. A listagem continua mostrando o nome antigo!

A ESTRATÉGIA: NORMALIZAÇÃO COMO NO BACKEND 🏗️

A recomendação é clara: **trate o estado do frontend como um banco de dados**.

1️⃣ ESTRUTURA NORMALIZADA COM MAP
Uma única fonte da verdade. O `id` é a chave, o objeto é o valor.
👉 [VER IMAGEM 1: Estrutura do Catálogo]

2️⃣ ÍNDICES PARA QUERIES RÁPIDAS
Precisa filtrar por status? Não use `filter()`. Use um Map de índices. Busca O(1).
👉 [VER IMAGEM 2: Exemplo de Indexação]

3️⃣ ATUALIZAÇÃO REATIVA GLOBAL
Editou em um lugar? Todas as telas atualizam automaticamente.
👉 [VER IMAGEM 3: Atualização Atômica]

OS BENEFÍCIOS QUE TRANSFORMAM A APLICAÇÃO 🚀

⚡ **Performance Brutal**: Busca por ID é O(1). Navegação instantânea.
🎯 **Consistência Garantida**: Nunca mais mostre dados velhos.
💾 **Offline-First Natural**: Persistir o catálogo é trivial.

O QUE EVITAR (ARMADILHAS COMUNS) ⚠️

❌ **Arrays de Objetos Duplicados**: O caminho mais rápido para bugs.
❌ **Mutações Diretas**: Sempre use métodos do catálogo para garantir a reatividade.

A PERGUNTA QUE DEFINE APLICAÇÕES ESCALÁVEIS 🤔

**Quantos bugs de "dados desatualizados" você já enfrentou?**

O Catalog Pattern não é modismo. É sobre **eliminar uma classe inteira de bugs**.

👇 Como você gerencia estado global? Já usou Maps no frontend?

#vuejs #react #frontend #statemanagement #pinia #redux #arquitetura #performance #webdev

---

📸 SUGESTÃO DE IMAGENS (CARROSSEL)

IMAGEM 1 (Estrutura):
```typescript
interface CatalogState {
  // Fonte única da verdade (Normalizada)
  entities: Map<string, Patient>;
  
  // Índices para performance
  indexes: {
    byStatus: Map<string, Set<string>>;
  };
}
```

IMAGEM 2 (Indexação):
```typescript
// Busca O(1) - Instantânea
const activeIds = catalog.indexes.byStatus.get('active');
const patients = [...activeIds].map(id => catalog.entities.get(id));
```

IMAGEM 3 (Atualização):
```typescript
function updatePatient(id: string, changes: Partial<Patient>) {
  const current = catalog.entities.get(id);
  
  // Atualiza a única instância em memória
  catalog.entities.set(id, { ...current, ...changes });
  
  // ✅ Listagem atualiza
  // ✅ Detalhes atualiza
  // ✅ Sidebar atualiza
}
```

IMAGEM 4 (Capa):
Ilustração de um "catálogo" digital organizado em cartões conectados por linhas, estilo moderno e limpo, cores suaves.
