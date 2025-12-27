# 🪟 AppModal

O `AppModal` é um componente híbrido e flexível que unifica a lógica de **Modais** (popups centralizados) e **Drawers** (painéis laterais deslizantes).

---

## 📝 Visão Geral

Em vez de decidir no código da página se você quer um `<a-modal>` ou um `<a-drawer>`, você usa o `<AppModal>` e controla o comportamento via props. Isso permite mudar a UX de uma funcionalidade inteira (de modal para drawer) alterando apenas uma string.

### Recursos Principais
*   🔄 **Híbrido**: Funciona como Modal ou Drawer.
*   📱 **Responsivo**: Ajusta larguras automaticamente baseado no tamanho da tela e prop `size`.
*   🎨 **Cabeçalho Rico**: Suporte a ícones, títulos, subtítulos e ações extras no header.
*   🦶 **Rodapé Padronizado**: Já vem com botões "Cancelar" e "Salvar" configurados (customizáveis).

---

## 💻 Exemplo de Uso

```vue
<template>
  <GlobalButton label="Abrir Modal" @click="isOpen = true" />

  <AppModal
    v-model:open="isOpen"
    title="Editar Paciente"
    subtitle="Alterar dados cadastrais"
    icon="User"
    variant="drawer"
    size="md"
    @ok="saveData"
  >
    <FieldInput label="Nome" v-model="form.name" />
    
    <!-- Ações customizadas no header -->
    <template #actions>
      <GlobalButton onlyicon icon="Trash" danger />
    </template>
  </AppModal>
</template>
```

---

## ⚙️ Props

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `open` | `Boolean` | `false` | Controla a visibilidade (use `v-model:open`). |
| `variant` | `String` | `'modal'` | `'modal'` (centro) ou `'drawer'` (lateral). |
| `placement` | `String` | `'right'` | Posição do drawer (`right`, `left`, `top`, `bottom`). |
| `size` | `String` | `'lg'` | Largura predefinida: `'xs'`, `'sm'`, `'md'`, `'lg'`, `'xl'`, `'full'`. |
| `title` | `String` | `''` | Título principal no cabeçalho. |
| `subtitle` | `String` | `''` | Texto auxiliar abaixo do título. |
| `icon` | `String` | `''` | Nome do ícone (Lucide) exibido ao lado do título. |
| `closable` | `Boolean` | `true` | Exibe o botão "X" de fechar. |
| `maskClosable` | `Boolean` | `true` | Fecha ao clicar fora (na máscara). |

---

## 🔌 Slots

| Slot | Descrição |
| :--- | :--- |
| `default` | Conteúdo principal do modal/drawer. |
| `actions` | Área no canto superior direito do cabeçalho (ideal para botões de ajuda ou menu). |
| `footer` | Substitui o rodapé padrão. Se usado, você deve implementar seus próprios botões. |

---

## 📡 Eventos

| Evento | Payload | Descrição |
| :--- | :--- | :--- |
| `update:open` | `Boolean` | Emitido quando o estado de abertura muda. |
| `ok` | - | Emitido ao clicar no botão de ação primária (Salvar/Confirmar). |
| `cancel` | - | Emitido ao fechar o modal (botão Cancelar, X ou máscara). |

---

## 📐 Tamanhos (Sizes)

O sistema de tamanhos abstrai pixels para garantir consistência:

*   **xs**: 360px (Mobile friendly)
*   **sm**: 480px
*   **md**: 720px (Tablet)
*   **lg**: 900px (Desktop standard)
*   **xl**: 1200px (Wide)
*   **full**: 100% da tela (Overlay completo)

---

## 🏗️ AppGlobalModal

Existe uma variação chamada `AppGlobalModal` (`@components/ui/AppGlobalModal.vue`).

*   **O que é**: É o container "singleton" que fica no `AppShell` (ou layout raiz).
*   **Como usar**: Você não usa este componente diretamente. Você usa o composable `useModal()` para abrir modais dinamicamente sem precisar declarar o componente na página.

```javascript
// Exemplo de uso do sistema de modal global
import { useModal } from '@composables/useModal'
import UserForm from './UserForm.vue'

const { openModal } = useModal()

function editUser(user) {
  openModal({
    component: UserForm,
    props: { userId: user.id },
    title: 'Editar Usuário',
    variant: 'drawer'
  })
}
```
