# ⌨️ FieldInput

O `FieldInput` é um componente "camaleão" (Facade) que renderiza diferentes tipos de entrada de dados baseados na prop `type`. Ele padroniza labels, ícones e comportamento de v-model.

---

## 📝 Visão Geral

Em vez de importar 10 componentes diferentes (`FieldMoney`, `FieldCpf`, `FieldPhone`, `FieldText`, `FieldColor`), você importa apenas o `FieldInput` e define o `type`. Isso simplifica drasticamente a construção de formulários.

### Tipos Suportados (`type`)
*   **Texto Padrão**: `text`, `email`, `password`, `textarea`.
*   **Máscaras Brasileiras**: `cpf`, `cnpj`, `cpf-cnpj`, `phone`.
*   **Financeiro**: `money` (formata R$ automaticamente).
*   **Visual**: `color`, `background` (gradientes).
*   **Editor Rico**: `richtext` (WYSIWYG).
*   **Toggle**: `switch`, `checkbox`.

---

## 💻 Exemplo de Uso

```vue
<!-- Texto Simples -->
<FieldInput label="Nome Completo" v-model="form.name" />

<!-- Com Máscara de CPF -->
<FieldInput 
  type="cpf" 
  label="CPF do Titular" 
  v-model="form.document" 
/>

<!-- Monetário -->
<FieldInput 
  type="money" 
  label="Valor da Consulta" 
  v-model="form.price" 
/>

<!-- Toggle Switch -->
<FieldInput 
  type="switch" 
  label="Ativo?" 
  v-model="form.isActive" 
/>
```

---

## ⚙️ Props

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `modelValue` | `Any` | - | Valor do input (v-model). |
| `type` | `String` | `'text'` | Define o comportamento e máscara do input. |
| `label` | `String` | `''` | Rótulo exibido acima do input. |
| `placeholder` | `String` | `''` | Texto de ajuda dentro do input. |
| `disabled` | `Boolean` | `false` | Bloqueia edição. |
| `iconLeft` | `String` | `''` | Ícone no início do input. |
| `iconRight` | `String` | `''` | Ícone no final do input. |
| `min` / `max` | `Number` | - | Limites para tipos numéricos/money. |

---

## 🧩 Arquitetura Interna

O `FieldInput` usa um `v-if/v-else-if` gigante para delegar a renderização para sub-componentes especializados quando necessário:

*   `type="money"` -> Renderiza `<FieldInputMoney>`
*   `type="phone"` -> Renderiza `<FieldInputPhone>`
*   Outros -> Renderiza `<a-input>` ou `<a-textarea>`

Isso mantém a API pública limpa enquanto encapsula a complexidade das bibliotecas de máscara (como `v-money` ou `imask`) dentro dos sub-componentes.

---

## ⚠️ Notas Importantes

1.  **Money**: O valor retornado no `v-model` é sempre `Number` (float), não string formatada. O componente trata a conversão.
2.  **CPF/CNPJ**: O `v-model` retorna a string com pontuação ou sem, dependendo da configuração interna do sub-componente (padronizado para manter pontuação neste projeto).
