<template>
  <Card title="Layouts de Form" subtitle="Horizontal e inline" headerIcon="PanelsTop">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <div class="text-sm mb-2">Horizontal</div>
        <a-form layout="horizontal" :labelCol="{ span: 6 }" :wrapperCol="{ span: 18 }">
          <a-form-item label="Nome">
            <a-input v-model:value="h1" />
          </a-form-item>
          <a-form-item label="Email">
            <a-input v-model:value="h2" />
          </a-form-item>
        </a-form>
      </div>
      <div>
        <div class="text-sm mb-2">Inline</div>
        <a-form layout="inline">
          <a-form-item label="Busca">
            <a-input v-model:value="i1" placeholder="Digite" />
          </a-form-item>
          <a-form-item label="Status">
            <a-select v-model:value="i2" style="width: 160px">
              <a-select-option value="ativo">Ativo</a-select-option>
              <a-select-option value="inativo">Inativo</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item>
            <a-button type="primary">Filtrar</a-button>
          </a-form-item>
        </a-form>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const h1 = ref('')
const h2 = ref('')
const i1 = ref('')
const i2 = ref('ativo')
</script>
