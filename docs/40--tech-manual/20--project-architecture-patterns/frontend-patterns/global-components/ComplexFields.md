---
title: Inputs Complexos
subtitle: Campos Avançados de Formulário
description: Componentes de input para dados ricos como Rich Text, Pickers, Transfer e Imagens.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Complex Fields

# 🎛️ Inputs Complexos

**Componentes de formulário especializados para interações que vão além de simples texto ou seleção.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

## 1. 📝 FieldTextEditor (Rich Text)

Editor WYSIWYG completo baseado em **TipTap** ou **Quill**. Ideal para prontuários, observações longas ou modelos de e-mail.

### Recursos
*   Formatação (Negrito, Itálico, Listas).
*   Limpeza automática de HTML sujo (sanitize).
*   Suporte a templates pré-definidos.

```vue
<FieldTextEditor 
  label="Evolução do Paciente" 
  v-model="form.evolution_text" 
  :toolbar="['bold', 'italic', 'list']"
/>
```

---

## 2. ↔️ FieldTransfer

Componente para mover itens entre duas listas (Origem -> Destino). Muito usado para associar permissões a perfis ou usuários a grupos.

### Props
*   `dataSource`: Lista completa de itens.
*   `targetKeys`: Array de IDs dos itens selecionados (lado direito).
*   `titles`: `['Disponíveis', 'Selecionados']`.

```vue
<FieldTransfer
  dataSource={allPermissions}
  v-model:targetKeys="role.permission_ids"
  :titles="['Permissões Disponíveis', 'Atribuídas']"
  showSearch
/>
```

---

## 3. ⚖️ FieldScale (NPS/Likert)

Input para avaliações numéricas ou escalas de satisfação.

*   Renderiza uma série de botões numerados ou estrelas.
*   Usado em formulários de feedback (`PatientFeedback`).

```vue
<FieldScale 
  label="Qual a probabilidade de nos indicar?" 
  :min="0" 
  :max="10" 
  v-model="feedback.score" 
/>
```

---

## 4. 🔘 FieldChoice (Radio Group Avançado)

Alternativa visual ao `FieldSelect` para poucas opções. Renderiza como botões segmentados ou cards selecionáveis.

### Modos
*   `button`: Botões lado a lado.
*   `card`: Cards grandes com ícone e descrição.

```vue
<FieldChoice
  label="Sexo"
  v-model="form.gender"
  type="button"
  :options="[
    { label: 'Masculino', value: 'M' },
    { label: 'Feminino', value: 'F' }
  ]"
/>
```

---

## 5. 🎨 ColorPickerInput & IconPickerInput

Seletores visuais para personalização de sistema.

### ColorPickerInput
Input com preview da cor e popover para escolha hexadecimal/RGB.
```vue
<ColorPickerInput label="Cor da Agenda" v-model="calendar.color" />
```

> **Nota**: Existe também o componente `ColorField` (`@components/ui/ColorField.vue`), que é uma implementação alternativa usando `input[type="color"]` nativo e botões Tailwind. Prefira `ColorPickerInput` para formulários padronizados, e `ColorField` para interações mais simples ou customizadas.

### IconPickerInput
Grid pesquisável de ícones (Lucide/FontAwesome).
```vue
<IconPickerInput label="Ícone do Menu" v-model="menu.icon" />
```

---

## 6. 🖼️ ImageUploadField

Wrapper especializado do `FieldUpload` para **uma única imagem** (Avatar, Logo).

*   **Preview Circular/Quadrado**: Exibe a imagem atual.
*   **Crop**: (Opcional) Permite recortar antes de enviar.
*   **Feedback**: Mostra progresso de upload sobre a imagem.

```vue
<ImageUploadField 
  label="Foto do Perfil"
  v-model="user.avatar_url"
  shape="circle"
  action="/api/v1/users/avatar"
/>
```

---

## 7. 🔛 FieldToggle (Switch)

Alternador binário (Ligado/Desligado). Pode ser usado com ou sem rótulo.

### Uso
```vue
<!-- Switch simples -->
<FieldToggle v-model="settings.notifications" label="Receber notificações" />

<!-- Com label posicionado -->
<FieldToggle 
  v-model="user.is_active" 
  label="Usuário Ativo" 
  labelPosition="left" 
/>
```

### Props
| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `value` | `Boolean` | `false` | Valor do v-model. |
| `label` | `String` | - | Texto exibido ao lado. |
| `labelPosition` | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | Posição do texto. |

