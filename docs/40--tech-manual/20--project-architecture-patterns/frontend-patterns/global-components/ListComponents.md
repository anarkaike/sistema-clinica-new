# 📋 Componentes de Lista

Conjunto de componentes para exibição de coleções de dados, desde listas simples até grids complexos com paginação.

---

## 1. 🗂️ ListCard

O `ListCard` é o componente mais robusto para exibir listas de entidades. Ele gerencia estados de vazio (`EmptyState`), animações de entrada (`TransitionGroup`) e ações padrão por item.

### Recursos
*   ✨ **Animações**: Itens deslizam suavemente ao serem adicionados/removidos.
*   🔘 **Ações Padronizadas**: Botões de Editar, Excluir e Ver já integrados via props.
*   🚫 **Empty State**: Exibe ilustração amigável quando a lista está vazia.
*   🔽 **Expansão**: Suporte a itens expansíveis (accordion) para ver detalhes.

### Exemplo
```vue
<ListCard
  :items="patients"
  :empty-state="{ title: 'Nenhum paciente', icon: 'Users' }"
  has-edit-click
  has-delete-click
  @edit-click="editPatient"
  @delete-click="confirmDelete"
>
  <template #item="{ item }">
    <div class="font-bold">{{ item.name }}</div>
    <div class="text-sm text-gray-500">{{ item.email }}</div>
  </template>
  
  <!-- Detalhes ao expandir -->
  <template #item-expanded="{ item }">
    <PatientHistory :patient-id="item.id" />
  </template>
</ListCard>
```

---

## 2. 📜 ExpandableList

Uma versão simplificada do `ListCard`, focada apenas em listas onde o comportamento principal é expandir/colapsar itens. Ideal para FAQs, históricos ou logs simples.

---

## 3. 🔢 Pagination / PaginationBar

Componentes para navegar entre páginas de resultados.

*   **`Pagination`**: Wrapper do Ant Design Pagination.
*   **`PaginationBar`**: Componente composto que exibe "Mostrando 1-10 de 50" à esquerda e os botões de página à direita. Geralmente usado no rodapé de tabelas ou `ListCard`s.

### Exemplo
```vue
<PaginationBar
  :current="page"
  :total="totalItems"
  :pageSize="perPage"
  @change="fetchPage"
/>
```

---

## 4. 🧩 ListEntityItem

Um sub-componente usado internamente pelo `ListCard` para renderizar a linha, o ícone e os botões de ação com o layout correto (flexbox, alinhamentos, responsividade). Você raramente o usará diretamente, a menos que esteja construindo uma lista customizada do zero.
