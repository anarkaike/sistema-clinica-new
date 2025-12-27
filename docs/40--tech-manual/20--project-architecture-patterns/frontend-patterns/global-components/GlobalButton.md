# 🔘 GlobalButton

O `GlobalButton` é a evolução do botão padrão. Ele não apenas clica, mas pode carregar, confirmar, explicar e exibir popovers, tudo via props.

---

## 📝 Visão Geral

Este componente resolve a "div soup" que geralmente envolve botões complexos. Em vez de envolver um botão em um Tooltip, depois em um Popover, depois adicionar um `v-if` para um Loader, o `GlobalButton` encapsula tudo isso.

### Recursos Principais
*   ⏳ **Loading Automático**: Substitui o ícone por um spinner quando `loading` é `true`.
*   💬 **Tooltip Integrado**: Prop `tooltip` adiciona explicação ao hover.
*   ⚠️ **Confirmação Nativa**: Prop `confirm` abre um popover de "Tem certeza?" antes de emitir o click.
*   📦 **Popover Slot**: Pode abrir um conteúdo complexo (slot `#popover`) ao clicar.
*   🎨 **Variantes**: Suporte a diversos estilos visuais (Primary, Secondary, Danger, Ghost, etc).

---

## 💻 Exemplo de Uso

### Simples
```vue
<GlobalButton label="Salvar" icon="Save" @click="save" />
```

### Com Confirmação
```vue
<GlobalButton 
  label="Excluir" 
  danger 
  confirm 
  confirm-text="Deseja realmente apagar este registro?"
  @click="deleteRecord" 
/>
```

### Apenas Ícone com Tooltip
```vue
<GlobalButton 
  onlyicon 
  icon="Edit" 
  tooltip="Editar Registro" 
  @click="edit" 
/>
```

---

## ⚙️ Props Principais

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `label` | `String` | `''` | Texto do botão. |
| `icon` | `String` | `''` | Nome do ícone (Lucide). |
| `onlyicon` | `Boolean` | `false` | Se `true`, esconde o label e ajusta o padding para quadrado. |
| `loading` | `Boolean` | `false` | Desabilita o botão e mostra spinner. |
| `disabled` | `Boolean` | `false` | Desabilita interações. |
| `tooltip` | `String` | `''` | Texto exibido ao passar o mouse. |
| `confirm` | `Boolean` | `false` | Se `true`, exige confirmação antes de disparar `@click`. |
| `danger` | `Boolean` | `false` | Estilo de erro/perigo (vermelho). |
| `type` | `String` | `'default'` | Tipo do AntD (`primary`, `dashed`, `link`, `text`, `default`). |

---

## 🔌 Slots

| Slot | Descrição |
| :--- | :--- |
| `default` | Conteúdo do botão (se não usar `label`). |
| `popover` | Conteúdo exibido ao clicar (se `hasPopover` for true). |

---

## 🧠 Lógica de Confirmação

Quando a prop `confirm` está ativa:
1.  O clique inicial **NÃO** emite o evento `@click`.
2.  Abre-se um pequeno popover com "Confirmar" e "Cancelar".
3.  O evento `@click` só é emitido se o usuário clicar em "Confirmar" dentro do popover.

Isso elimina a necessidade de `window.confirm()` ou modais de confirmação separados para ações destrutivas simples.
