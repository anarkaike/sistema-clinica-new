import { ref, type Ref } from 'vue'

export interface EditableEntity {
  id?: number | string | null
  // Adicione outras propriedades comuns a entidades editáveis aqui
  [key: string]: any
}

const editingEntity: Ref<EditableEntity | null> = ref(null)

export function useEditingEntity() {
  const setEditingEntity = (entity: EditableEntity | null) => {
    editingEntity.value = entity
  }

  const clearEditingEntity = () => {
    editingEntity.value = null
  }

  return {
    editingEntity,
    setEditingEntity,
    clearEditingEntity,
  }
}
