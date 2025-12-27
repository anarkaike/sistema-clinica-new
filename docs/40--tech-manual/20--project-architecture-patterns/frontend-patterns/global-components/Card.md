# 🃏 Card

O `Card` é o container padrão para agrupamento de conteúdo no sistema. Ele define a superfície branca (ou escura), bordas, sombras e estrutura de cabeçalho.

---

## 📝 Visão Geral

Diferente de um `div` com classes CSS soltas, o `Card` garante que todo "bloco" de conteúdo tenha o mesmo espaçamento (padding), o mesmo arredondamento (border-radius) e o mesmo estilo de sombra.

### Recursos Principais
*   🏗️ **Estrutura Definida**: Header, Body e Footer (opcional).
*   🌑 **Dark Mode Ready**: Cores de fundo e bordas ajustam-se automaticamente.
*   🔧 **Header Flexível**: Suporta título, ícone e ações (botões no canto direito).

---

## 💻 Exemplo de Uso

```vue
<Card icon="Stethoscope" title="Informações Clínicas">
  <template #actions>
    <GlobalButton onlyicon icon="Edit" @click="edit" />
  </template>
  
  <div class="grid grid-cols-2 gap-4">
    <FieldInput label="Queixa Principal" />
    <FieldInput label="Histórico" />
  </div>
</Card>
```

---

## ⚙️ Props

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `title` | `String` | `''` | Título exibido no cabeçalho. |
| `icon` | `String` | `''` | Ícone ao lado do título. |
| `loading` | `Boolean` | `false` | Exibe um skeleton ou spinner sobre o conteúdo. |
| `noPadding` | `Boolean` | `false` | Remove o padding do corpo (útil para tabelas que encostam na borda). |

---

## 🔌 Slots

| Slot | Descrição |
| :--- | :--- |
| `default` | Conteúdo principal (corpo do card). |
| `actions` | Área direita do cabeçalho (botões). |
| `footer` | Área inferior (rodapé), geralmente com borda superior separadora. |
| `header` | Substitui todo o cabeçalho padrão (use com cautela). |

---

## 🎨 Estilização

O `Card` aplica automaticamente:
*   `bg-white dark:bg-slate-800`
*   `rounded-xl`
*   `shadow-sm`
*   `border border-slate-200 dark:border-slate-700`

Não tente sobrescrever essas classes externamente para manter a consistência visual.
