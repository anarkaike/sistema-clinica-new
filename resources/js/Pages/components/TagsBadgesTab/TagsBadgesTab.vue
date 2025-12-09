<template>
  <div>
    <SessionHeader title="Tags & Badges" subtitle="Categoria e status" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <Card title="Tags básicas" subtitle="closable e link" headerIcon="Tags">
        <div class="flex flex-wrap gap-2 items-center">
          <a-tag>Tag 1</a-tag>
          <a-tag><a href="https://www.antdv.com">Link</a></a-tag>
          <a-tag closable>Tag 2</a-tag>
          <a-tag closable @close.prevent>Prevent Default</a-tag>
        </div>
      </Card>

      <Card title="Cores" subtitle="Presets e custom" headerIcon="Palette">
        <div class="flex flex-wrap gap-2 items-center">
          <a-tag v-for="c in presets" :key="c" :color="c">{{ c }}</a-tag>
          <a-tag color="#f50">#f50</a-tag>
          <a-tag color="#2db7f5">#2db7f5</a-tag>
          <a-tag color="#87d068">#87d068</a-tag>
          <a-tag color="#108ee9">#108ee9</a-tag>
        </div>
      </Card>

      <Card title="Checkable" subtitle="Seleção de tópicos" headerIcon="Check">
        <div class="flex flex-wrap gap-2 items-center">
          <a-checkable-tag v-for="tag in topics" :key="tag" v-model:checked="checked[tag]">{{ tag }}</a-checkable-tag>
        </div>
      </Card>

      <Card title="Status" subtitle="success, processing, error, warning, default" headerIcon="Activity">
        <div class="flex flex-wrap gap-2 items-center">
          <a-tag color="success">success</a-tag>
          <a-tag color="processing">processing</a-tag>
          <a-tag color="error">error</a-tag>
          <a-tag color="warning">warning</a-tag>
          <a-tag color="default">default</a-tag>
        </div>
      </Card>

      <Card title="Badges básico" subtitle="count e overflowCount" headerIcon="Badge">
        <div class="flex flex-wrap gap-6 items-center">
          <a-badge :count="5"><a-button>Inbox</a-button></a-badge>
          <a-badge :count="0" show-zero><a-button>Zero</a-button></a-badge>
          <a-badge :count="99" :overflow-count="10"><a-button>Overflow 10</a-button></a-badge>
          <a-badge :count="120" :overflow-count="99"><a-button>Overflow 99</a-button></a-badge>
        </div>
      </Card>

      <Card title="Badges status" subtitle="success, processing, error, default, warning" headerIcon="Status">
        <div class="flex flex-wrap gap-4 items-center">
          <a-badge status="success" text="Sucesso" />
          <a-badge status="processing" text="Processando" />
          <a-badge status="error" text="Erro" />
          <a-badge status="default" text="Padrão" />
          <a-badge status="warning" text="Aviso" />
        </div>
      </Card>

      <Card title="Badges dot e offset" subtitle="Ponto e deslocamento" headerIcon="Dot">
        <div class="flex flex-wrap gap-6 items-center">
          <a-badge dot><a-button>Notificações</a-button></a-badge>
          <a-badge :count="7" :offset="[10, 0]"><a-button>Offset</a-button></a-badge>
          <a-badge :count="7" color="#2db7f5"><a-button>Custom color</a-button></a-badge>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import { reactive } from 'vue'
const presets = ['pink','red','orange','green','cyan','blue','purple']
const topics = ['Movies','Books','Music','Sports','Tech','Health','Finance','Travel']
const checked = reactive(Object.fromEntries(topics.map(t => [t, false])))
</script>
