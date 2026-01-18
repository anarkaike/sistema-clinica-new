<template>
  <Card title="Playground Avatar" subtitle="Ajuste e visualize" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-select v-model:value="size" :options="sizes" style="width: 200px" />
        <a-select v-model:value="shape" :options="shapes" style="width: 200px" />
        <a-select v-model:value="mode" :options="modes" style="width: 200px" />
        <FieldInput v-if="mode==='letter'" v-model="letter" placeholder="Letra(s)" />
        <FieldInput v-if="mode==='image'" v-model="src" placeholder="URL imagem" />
        <FieldInput v-model="bg" placeholder="Background color" />
        <FieldInput type="number" v-model="gap" :min="0" :max="8" placeholder="gap" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{$t('Commons.text.preview')}}</div>
        <AntAvatar :size="size" :shape="shape" :style="{ backgroundColor: bg }" :gap="gap">
          <template v-if="mode==='letter'">{{ letter }}</template>
          <template v-else-if="mode==='image'">
            <img :src="src" alt="avatar" />
          </template>
          <template v-else>
            <span>🙂</span>
          </template>
        </AntAvatar>
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetPerfil">{{$t('Commons.button.perfil_square')}}</a-button>
      <a-button @click="presetInicial">{{$t('Commons.button.inicial_circular')}}</a-button>
      <a-button @click="presetImagem">{{$t('Commons.button.imagem_grande')}}</a-button>
      <a-button @click="presetEmoji">{{$t('Commons.button.emoji_pequeno')}}</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import AntAvatar from '@components/ui/AntAvatar.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const sizes = [ { label: 'small', value: 'small' }, { label: 'default', value: 'default' }, { label: 'large', value: 'large' }, { label: '64', value: 64 } ]
const shapes = [ { label: 'circle', value: 'circle' }, { label: 'square', value: 'square' } ]
const modes = [ { label: 'letter', value: 'letter' }, { label: 'image', value: 'image' }, { label: 'emoji', value: 'emoji' } ]
const size = ref('large')
const shape = ref('circle')
const mode = ref('letter')
const letter = ref('AB')
const src = ref('https://xsgames.co/randomusers/avatar.php?g=pixel&key=9')
const bg = ref('#1890ff')
const gap = ref(4)
function presetPerfil(){ size.value = 'large'; shape.value = 'square'; mode.value = 'image'; src.value = 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=12'; bg.value = ''; gap.value = 4 }
function presetInicial(){ size.value = 'default'; shape.value = 'circle'; mode.value = 'letter'; letter.value = 'JR'; bg.value = '#7265e6'; gap.value = 3 }
function presetImagem(){ size.value = 64; shape.value = 'circle'; mode.value = 'image'; src.value = 'https://xsgames.co/randomusers/avatar.php?g=pixel&key=5'; bg.value = ''; gap.value = 4 }
function presetEmoji(){ size.value = 'small'; shape.value = 'circle'; mode.value = 'emoji'; bg.value = '#ffbf00'; gap.value = 2 }
</script>
