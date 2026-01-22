⚡ TANSTACK QUERY + PINIA: CACHE INTELIGENTE

Qual a diferença entre uma aplicação que parece lenta e uma que parece mágica?

Não é a velocidade do servidor. É a **percepção de latência**.
A forma mais eficaz de eliminar essa percepção é através de **cache inteligente**.

O PROBLEMA QUE FRUSTRA USUÁRIOS 😡

Cenário comum:
1. Usuário abre listagem → **2s de loading**
2. Clica em um item → **2s de loading**
3. Volta para a listagem → **2s de loading NOVAMENTE**

Por que a aplicação não "lembra" do que acabou de ver?

A ESTRATÉGIA: TANSTACK QUERY + CATALOG STORE 🤝

A recomendação é combinar duas ferramentas poderosas:

1️⃣ TANSTACK QUERY GERENCIA AS REQUISIÇÕES
Ele sabe quando buscar, quando usar cache e quando dedublicar.
👉 [VER IMAGEM 1: Configuração Básica]

2️⃣ CATALOG STORE ARMAZENA OS DADOS
Use o Pinia como fonte da verdade. O TanStack Query busca, mas popula o Catálogo.
👉 [VER IMAGEM 2: Integração]

3️⃣ PLACEHOLDER DATA = MÁGICA
Use os dados do Catálogo como "placeholder" enquanto o servidor revalida. Resultado: **Transição instantânea**.
👉 [VER IMAGEM 3: Zero Latência]

OS BENEFÍCIOS QUE TRANSFORMAM A EXPERIÊNCIA 🚀

⚡ **Latência Percebida = Zero**: Telas abrem instantaneamente.
🔄 **Deduplicação Automática**: 5 componentes pedem a mesma coisa? Só 1 request sai.
📡 **Revalidação Inteligente**: Dados sempre frescos, sem refresh manual.

O QUE EVITAR (ARMADILHAS COMUNS) ⚠️

❌ **Cache Infinito**: `staleTime: Infinity` é perigoso. Use tempos sensatos (ex: 5 min).
❌ **Invalidação Manual Excessiva**: Deixe o Query Client cuidar disso.
❌ **Ignorar Placeholder**: Mostrar spinner quando você JÁ TEM os dados é um crime de UX.

A PERGUNTA QUE DEFINE PRODUTOS PREMIUM 🤔

**Sua aplicação parece rápida ou É rápida?**

Usuários medem latência com **frustração**.
- Spinner de 200ms? **Frustrante.**
- Dados instantâneos enquanto revalida? **Mágico.**

👇 Como você gerencia cache? Já usa TanStack Query?

#tanstackquery #reactquery #vuejs #react #frontend #performance #cache #ux #webdev #javascript

---

📸 SUGESTÃO DE IMAGENS (CARROSSEL)

IMAGEM 1 (Query):
```typescript
const { data } = useQuery({
  queryKey: ['patients', filters],
  queryFn: () => api.patients.list(filters),
  staleTime: 5 * 60 * 1000, // 5 min fresco
  gcTime: 10 * 60 * 1000,   // 10 min em memória
});
```

IMAGEM 2 (Integração):
```typescript
const { data } = useQuery({
  queryKey: ['patients'],
  queryFn: async () => {
    const response = await api.patients.list();
    // ✅ Popula o catálogo global
    catalogStore.syncFromQuery(response.data);
    return response.data;
  }
});
```

IMAGEM 3 (Zero Latência):
```typescript
const { data } = useQuery({
  queryKey: ['patient', id],
  queryFn: () => api.patients.get(id),
  // ✨ Mágica aqui:
  placeholderData: () => catalogStore.entities.get(id)
});
// A tela abre NA HORA com dados do catálogo!
```

IMAGEM 4 (Capa):
Gráfico minimalista mostrando dados fluindo de um cache (representado por um cubo brilhante) para a tela instantaneamente.
