# 🔽 FieldSelect

O `FieldSelect` é o componente universal para seleção de opções, encapsulando `Select`, `TreeSelect` e `Cascader` do Ant Design.

---

## 📝 Visão Geral

Este componente simplifica a criação de dropdowns, normalizando a interface de props e garantindo estilos consistentes (largura mínima, limpeza de campo, busca).

### Recursos Principais
*   🔄 **Multifuncional**: Suporta lista simples, árvore hierárquica e cascata via prop `type`.
*   🔍 **Busca Integrada**: `showSearch` habilitado por padrão.
*   🧹 **Limpeza Fácil**: `allowClear` habilitado por padrão.
*   📏 **Largura Responsiva**: Prop `minWidth` garante que o select não colapse em telas vazias.

---

## 💻 Exemplo de Uso

### Select Simples
```vue
<FieldSelect
  label="Status Civil"
  v-model:value="form.maritalStatus"
  :options="[
    { label: 'Solteiro', value: 'single' },
    { label: 'Casado', value: 'married' }
  ]"
/>
```

### Tree Select (Hierárquico)
```vue
<FieldSelect
  type="tree"
  label="Categoria do Procedimento"
  v-model:value="form.categoryId"
  :tree-data="categoryTree"
/>
```

### Select Múltiplo
```vue
<FieldSelect
  mode="multiple"
  label="Tags"
  v-model:value="form.tags"
  :options="tagOptions"
/>
```

---

## ⚙️ Props

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `type` | `String` | `'select'` | `'select'`, `'tree'`, `'cascader'`. |
| `value` | `Any` | `null` | Valor selecionado (`v-model:value`). |
| `options` | `Array` | `[]` | Lista `{ label, value }` para `type="select"`. |
| `treeData` | `Array` | `[]` | Estrutura hierárquica para `type="tree"`. |
| `mode` | `String` | `undefined` | Use `'multiple'` ou `'tags'` para seleção múltipla. |
| `showSearch` | `Boolean` | `true` | Habilita filtro de texto nas opções. |
| `allowClear` | `Boolean` | `true` | Exibe botão "X" para limpar seleção. |
| `minWidth` | `String` | `'240px'` | Largura mínima do componente. |

---

## 🧩 Componentes Especializados

Além do `FieldSelect` genérico, temos wrappers pré-configurados para entidades comuns do sistema. Prefira usá-los quando aplicável:

*   **`UserSelect`**: Busca usuários/profissionais (com suporte a avatar).
*   **`ServiceSelect`**: Busca serviços/procedimentos.
*   **`FieldChoice`**: Para opções pequenas e fixas (renderiza como botões ou radio).

Estes componentes estendem `FieldSelect` ou compõem sobre ele, já trazendo a lógica de busca na API (via TanStack Query ou Props).
