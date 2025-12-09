<template>
  <div>
    <SessionHeader title="Avatar" subtitle="Imagens, letras, grupos e estilos" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <Card title="Tamanhos e Formas" subtitle="Circle e square" headerIcon="User">
        <div class="flex flex-wrap gap-3 items-center">
          <a-avatar :size="64">A</a-avatar>
          <a-avatar size="large">B</a-avatar>
          <a-avatar>C</a-avatar>
          <a-avatar size="small">D</a-avatar>
          <a-avatar shape="square" :size="64">SQ</a-avatar>
          <a-avatar shape="square" size="large">L</a-avatar>
          <a-avatar shape="square">M</a-avatar>
          <a-avatar shape="square" size="small">S</a-avatar>
        </div>
      </Card>

      <Card title="Letras e Cores" subtitle="Backgrounds custom" headerIcon="Palette">
        <div class="flex flex-wrap gap-2">
          <a-avatar v-for="(c,i) in colorList" :key="i" :style="{ backgroundColor: c }">{{ letters[i%letters.length] }}</a-avatar>
        </div>
      </Card>

      <Card title="Gap de Letras" subtitle="Ajuste de gap" headerIcon="LetterCase">
        <div class="flex flex-wrap gap-3 items-center">
          <a-avatar size="large" :style="{ backgroundColor: '#f56a00' }" :gap="4">U</a-avatar>
          <a-avatar size="large" :style="{ backgroundColor: '#7265e6' }" :gap="3">Lucy</a-avatar>
          <a-avatar size="large" :style="{ backgroundColor: '#ffbf00' }" :gap="2">Tom</a-avatar>
          <a-avatar size="large" :style="{ backgroundColor: '#00a2ae' }" :gap="1">Edward</a-avatar>
        </div>
      </Card>

      <Card title="Imagens" subtitle="Avatares de imagem" headerIcon="Image">
        <div class="flex flex-wrap gap-2">
          <a-avatar v-for="k in 12" :key="k" :src="`https://xsgames.co/randomusers/avatar.php?g=pixel&key=${k}`" />
        </div>
      </Card>

      <Card title="Grupos" subtitle="Max count e estilos" headerIcon="Users">
        <div class="space-y-3">
          <a-avatar-group>
            <a-avatar :src="img(1)" />
            <a-avatar :style="{ backgroundColor: '#f56a00' }">K</a-avatar>
            <a-avatar :style="{ backgroundColor: '#87d068' }">U</a-avatar>
            <a-avatar :style="{ backgroundColor: '#1890ff' }">A</a-avatar>
          </a-avatar-group>
          <a-divider />
          <a-avatar-group :max-count="2" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf' }">
            <a-avatar :src="img(2)" />
            <a-avatar :style="{ backgroundColor: '#1890ff' }">K</a-avatar>
            <a-avatar :style="{ backgroundColor: '#87d068' }">U</a-avatar>
            <a-avatar :style="{ backgroundColor: '#1890ff' }">A</a-avatar>
          </a-avatar-group>
          <a-divider />
          <a-avatar-group :max-count="2" size="large" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf' }">
            <a-avatar :src="img(3)" />
            <a-avatar :style="{ backgroundColor: '#1890ff' }">K</a-avatar>
            <a-avatar :style="{ backgroundColor: '#87d068' }">U</a-avatar>
            <a-avatar :style="{ backgroundColor: '#1890ff' }">A</a-avatar>
          </a-avatar-group>
          <a-divider />
          <a-avatar-group :max-count="2" max-popover-trigger="click" size="large" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf', cursor: 'pointer' }">
            <a-avatar :src="img(4)" />
            <a-avatar :style="{ backgroundColor: '#f56a00' }">K</a-avatar>
            <a-avatar :style="{ backgroundColor: '#87d068' }">U</a-avatar>
            <a-avatar :style="{ backgroundColor: '#1890ff' }">A</a-avatar>
          </a-avatar-group>
          <a-divider />
          <a-avatar-group shape="square">
            <a-avatar :style="{ backgroundColor: '#fde3cf' }">A</a-avatar>
            <a-avatar :style="{ backgroundColor: '#1890ff' }">B</a-avatar>
            <a-avatar :style="{ backgroundColor: '#87d068' }">C</a-avatar>
            <a-avatar :style="{ backgroundColor: '#f56a00' }">D</a-avatar>
          </a-avatar-group>
        </div>
      </Card>

      <Card title="Avatar com Badge" subtitle="Status e contador" headerIcon="Badge">
        <div class="flex flex-wrap gap-4 items-center">
          <a-badge :count="5"><a-avatar :src="img(5)" /></a-badge>
          <a-badge dot><a-avatar :style="{ backgroundColor: '#1890ff' }">A</a-avatar></a-badge>
          <a-badge status="success"><a-avatar :style="{ backgroundColor: '#87d068' }">U</a-avatar></a-badge>
          <a-badge status="processing"><a-avatar :style="{ backgroundColor: '#7265e6' }">P</a-avatar></a-badge>
          <a-badge status="error"><a-avatar :style="{ backgroundColor: '#f56a00' }">E</a-avatar></a-badge>
        </div>
      </Card>
    </div>
  </div>
  
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
const letters = ['A','B','C','D','E','F','G','H','I','J','K','L']
const colorList = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae', '#1890ff', '#87d068', '#eb2f96', '#faad14', '#13c2c2', '#2f54eb', '#52c41a', '#f5222d']
const img = (k) => `https://xsgames.co/randomusers/avatar.php?g=pixel&key=${k}`
</script>
