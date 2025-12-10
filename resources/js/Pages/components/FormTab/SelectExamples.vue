<template>
  <Card title="Select" subtitle="Select, TreeSelect e Cascader" headerIcon="ListChecks">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Select simples</div>
        <FieldSelect v-model:value="s1" type="select" :options="opts" placeholder="Escolha" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Select múltiplo</div>
        <FieldSelect v-model:value="s2" type="select" :options="opts" mode="multiple" placeholder="Multi" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Select tags</div>
        <FieldSelect v-model:value="s3" type="select" :options="opts" mode="tags" placeholder="Tags" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">TreeSelect</div>
        <FieldSelect v-model:value="s4" type="tree" :treeData="tree" placeholder="Árvore" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Cascader</div>
        <FieldSelect v-model:value="s5" type="cascader" :cascaderOptions="casc" placeholder="Cascata" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import { useUserStatusOptions } from '../../../modules/users/data/lookups'
import { useServiceStatusOptions } from '../../../modules/services/data/lookups'

const userStatus = useUserStatusOptions('value')
const serviceStatus = useServiceStatusOptions('id')
const opts = computed(() => userStatus.data?.value || [])
const tree = [ { title: 'Node 1', value: 'n1', children: [ { title: 'Child 1', value: 'n1-1' } ] } ]
const casc = [ { label: 'Z1', value: 'z1', children: [ { label: 'Z1-A', value: 'z1a' } ] } ]
const s1 = ref(null)
const s2 = ref([])
const s3 = ref([])
const s4 = ref(null)
const s5 = ref([])
</script>
