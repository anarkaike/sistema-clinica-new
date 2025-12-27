# 📤 FieldUpload

O `FieldUpload` gerencia o upload de arquivos e imagens, oferecendo suporte a Drag-and-Drop, pré-visualização e upload automático para a API.

---

## 📝 Visão Geral

Este componente abstrai o complexo `a-upload` do Ant Design. Ele pode funcionar em dois modos principais:
1.  **Manual**: Apenas armazena o objeto `File` no `v-model`, deixando o envio para quando o formulário for salvo.
2.  **Automático** (`auto` prop): Envia o arquivo para `/v1/uploads` imediatamente após a seleção e retorna o ID/URL do arquivo salvo.

### Recursos Principais
*   🖼️ **Múltiplos Tipos**: Lista de texto, cards de imagem ou área de arraste (`dragger`).
*   🚀 **Upload Automático**: Integração nativa com endpoint de upload temporário.
*   🔒 **Validações**: Props para `accept` (extensões) e `maxCount`.

---

## 💻 Exemplo de Uso

### Upload de Documento (Manual)
```vue
<FieldUpload
  label="Anexar PDF"
  accept=".pdf"
  v-model:fileList="form.attachments"
  :max-count="1"
/>
```

### Galeria de Fotos (Automático)
```vue
<FieldUpload
  list-type="picture-card"
  multiple
  auto
  action="/api/v1/photos"
  v-model:fileList="uploadedPhotos"
  @uploaded="handleSuccess"
/>
```

### Área de Arraste (Dragger)
```vue
<FieldUpload
  dragger
  accept="image/*"
  v-model:fileList="files"
>
  <p class="text-gray-500">Arraste seus exames aqui</p>
</FieldUpload>
```

---

## ⚙️ Props

| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `fileList` | `Array` | `[]` | Lista de arquivos (`v-model:fileList`). |
| `listType` | `String` | `'text'` | `'text'`, `'picture'`, `'picture-card'`. |
| `dragger` | `Boolean` | `false` | Transforma em área de drag-and-drop. |
| `auto` | `Boolean` | `false` | Se true, faz upload imediato via XHR. |
| `accept` | `String` | `''` | MIME types ou extensões (ex: `.jpg,.png`). |
| `multiple` | `Boolean` | `false` | Permite selecionar vários arquivos. |
| `maxCount` | `Number` | - | Limite de arquivos. |

---

## 🧠 Modo Automático vs Manual

*   **Manual**: Ideal para formulários simples onde o arquivo é enviado junto com outros campos (multipart/form-data). O `fileList` contém objetos `File` JS puros (dentro de `originFileObj`).
*   **Automático**: Ideal para uploads grandes ou independentes (ex: avatar, galeria). O componente gerencia o estado de loading e erro de cada arquivo individualmente.

---

## 🧩 ImageUploadField

Para casos específicos de upload de **uma única imagem** com preview imediato (como foto de perfil), prefira usar o wrapper especializado `ImageUploadField.vue`, que já trata recorte e exibição circular/quadrada.
